// Run: node tests/browser-task004.cjs
// Requires Node 22+ and installed Windows Chrome/Edge. No test packages/server.
// Synthetic data is injected into isolated headless profiles ONLY, never bundled.
const { spawn } = require('node:child_process');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { createHash } = require('node:crypto');
const assert = require('node:assert/strict');
const { makeScenario, withSyntheticReviewMetadata, label } = require('./fixtures/scenario-synthetic.cjs');
const root = path.join(__dirname, '..');
const evidence = path.join(__dirname, 'evidence');
const url = pathToFileURL(path.join(root, 'index.html')).href;

async function run(name, executable) {
  console.log(name + ': checking local file in isolated offline browser context');
  const profile = await fs.mkdtemp(path.join(os.tmpdir(), 'historya-task004-'));
  // --no-sandbox is needed for headless renderer startup in this agent's sandbox.
  // It applies only to this disposable test process, not the application.
  const child = spawn(executable, ['--headless=new', '--no-sandbox', '--disable-gpu',
    '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0',
    '--user-data-dir=' + profile, 'about:blank'], { windowsHide: true });
  let socket;
  try {
    let stderr = '';
    const endpoint = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(Error('Browser startup timeout: ' + stderr)), 15000);
      child.on('error', error => { clearTimeout(timer); reject(error); });
      child.stderr.on('data', data => {
        stderr += data;
        const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
        if (match) { clearTimeout(timer); resolve(match[1]); }
      });
    });
    socket = new WebSocket(endpoint);
    await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
    const pending = new Map();
    const requests = [];
    const exceptions = [];
    const waiters = [];
    let sequence = 0;
    socket.onmessage = event => {
      const message = JSON.parse(event.data);
      if (message.id) {
        const promise = pending.get(message.id);
        if (!promise) return;
        pending.delete(message.id);
        clearTimeout(promise.timer);
        if (message.error) promise.reject(Error(JSON.stringify(message.error)));
        else promise.resolve(message.result);
      } else {
        if (message.method === 'Network.requestWillBeSent') requests.push(message.params.request.url);
        if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params);
        for (const waiter of [...waiters]) {
          if (waiter.method === message.method && waiter.session === message.sessionId) {
            waiters.splice(waiters.indexOf(waiter), 1);
            clearTimeout(waiter.timer); waiter.resolve(message.params);
          }
        }
      }
    };
    function send(method, params = {}, sessionId) {
      return new Promise((resolve, reject) => {
        const id = ++sequence;
        const timer = setTimeout(() => reject(Error('CDP timeout: ' + method)), 10000);
        pending.set(id, { resolve, reject, timer });
        socket.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
      });
    }
    const version = await send('Browser.getVersion');
    const target = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId: target.targetId, flatten: true });
    const command = (method, params = {}) => send(method, params, sessionId);
    for (const domain of ['Page', 'Runtime', 'Network']) await command(domain + '.enable');
    await command('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
    async function size(width) {
      await command('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    }
    await size(1280);
    async function evaluate(expression) {
      const value = await command('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (value.exceptionDetails) throw Error(JSON.stringify(value.exceptionDetails));
      return value.result.value;
    }
    async function load() {
      const loaded = new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(Error('Page load timeout')), 10000);
        waiters.push({ method: 'Page.loadEventFired', session: sessionId, resolve, timer });
      });
      await command('Page.navigate', { url }); await loaded;
    }
    const click = id => evaluate(`document.getElementById(${JSON.stringify(id)}).click()`);
    const focus = () => evaluate('document.activeElement.id');
    const back = () => evaluate(`document.querySelector('[data-screen]:not([hidden]) [data-menu-return]').click()`);
    const chapterBack = () => evaluate('document.querySelector("[data-chapters-return]").click()');
    async function screen(id, focused) {
      assert.deepEqual(await evaluate(`[...document.querySelectorAll('[data-screen]')].filter(x=>!x.hidden).map(x=>x.id)`), [id]);
      assert.equal(await focus(), focused);
      assert.equal(await evaluate(`!!document.activeElement.closest('[hidden]')`), false);
    }
    async function key(key, code, virtual, shift = false) {
      for (const type of ['keyDown', 'keyUp']) {
        await command('Input.dispatchKeyEvent', { type, key, code, windowsVirtualKeyCode: virtual,
          nativeVirtualKeyCode: virtual, modifiers: shift ? 8 : 0,
          ...(type === 'keyDown' && (key === 'Enter' || key === ' ') ? { text: key === 'Enter' ? '\r' : ' ' } : {}) });
      }
    }
    async function screenshot(label) {
      const shot = await command('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
      await fs.writeFile(path.join(evidence, name + '-' + label + '.png'), Buffer.from(shot.data, 'base64'));
    }
    async function seed(scenarios, approvals = []) {
      await evaluate(`HistoryaScenarioData.scenarios.splice(0, Infinity, ...${JSON.stringify(scenarios)});
        HistoryaScenarioData.approvals.splice(0, Infinity, ...${JSON.stringify(approvals)});`);
    }
    await load();
    await screen('menu-screen', 'historya-title');
    assert.equal(await evaluate('document.getElementById("startup-fallback").hidden'), true);
    assert.equal(await evaluate('document.querySelectorAll("#menu-screen button").length'), 4);
    await key('Tab', 'Tab', 9); assert.equal(await focus(), 'start-button');
    await key('Enter', 'Enter', 13); await screen('chapters-screen', 'chapters-title');
    await back(); await screen('menu-screen', 'start-button');
    await key('Tab', 'Tab', 9); assert.equal(await focus(), 'chapters-button');
    await key(' ', 'Space', 32); await screen('chapters-screen', 'chapters-title');
    await back(); await screen('menu-screen', 'chapters-button');
    await key('Tab', 'Tab', 9); assert.equal(await focus(), 'instructions-button');
    await key('Enter', 'Enter', 13); await screen('instructions-screen', 'instructions-title');
    await key('Tab', 'Tab', 9); await key('Enter', 'Enter', 13);
    await screen('menu-screen', 'instructions-button');
    await key('Tab', 'Tab', 9); assert.equal(await focus(), 'credits-button');
    await key(' ', 'Space', 32); await screen('credits-screen', 'credits-title');
    await key('Tab', 'Tab', 9); await key('Enter', 'Enter', 13);
    await screen('menu-screen', 'credits-button');
    await click('chapters-button');
    assert.equal(await evaluate('document.querySelectorAll(".chapter-list button:not(:disabled)").length'), 3);
    const slots = await evaluate('HistoryaScenarios.slots');
    for (const slot of slots) {
      await click(slot.id + '-button'); await screen('unavailable-screen', 'unavailable-title');
      assert.match(await evaluate('document.getElementById("unavailable-message").textContent'), /Wala pang/);
      await key('Tab', 'Tab', 9); await key('Enter', 'Enter', 13);
      await screen('chapters-screen', slot.id + '-button');
    }
    await key('Tab', 'Tab', 9, true); assert.equal(await focus(), 'american-education-button');
    assert.equal(await evaluate('document.querySelectorAll("input,textarea,form").length'), 0);

    // Chapter failures must remain isolated; no synthetic text may be rendered.
    const first = makeScenario(slots[0]);
    const second = makeScenario(slots[1]);
    const secondMetadata = withSyntheticReviewMetadata(second);
    await seed([first, second], [secondMetadata]);
    await click('spanish-polo-button');
    assert.match(await evaluate('document.getElementById("unavailable-message").textContent'), /pagsusuri/);
    assert.equal(await evaluate(`document.body.textContent.includes(${JSON.stringify(label)})`), false);
    await chapterBack();
    assert.match(await evaluate('document.querySelector("#spanish-polo-button .chapter-note").textContent'), /pag-apruba/);
    for (const change of ['missing-history', 'missing-sources', 'duplicate-choices', 'duplicate-scenarios', 'version-mismatch']) {
      const bad = structuredClone(first);
      let approvals = [secondMetadata];
      let scenarios;
      if (change === 'missing-history') delete bad.history;
      if (change === 'missing-sources') bad.sources = [];
      if (change === 'duplicate-choices') bad.decisions[0].choices[1].id = 'a';
      if (change === 'version-mismatch') {
        const metadata = withSyntheticReviewMetadata(bad);
        approvals.push({ ...metadata, contentVersion: 'synthetic-v2' });
      }
      scenarios = [bad, second];
      if (change === 'duplicate-scenarios') scenarios.push(structuredClone(bad));
      await seed(scenarios, approvals);
      await click('spanish-polo-button'); await screen('unavailable-screen', 'unavailable-title');
      assert.match(await evaluate('document.getElementById("unavailable-message").textContent'), /hindi tugmang datos/);
      assert.equal(await evaluate(`document.body.textContent.includes(${JSON.stringify(label)})`), false);
      await chapterBack(); await screen('chapters-screen', 'spanish-polo-button');
      await click('american-education-button');
      // TASK-005 now opens structurally accepted TEST metadata at Introduction.
      await screen('intro-screen', 'intro-title');
      await click('intro-back'); await screen('chapters-screen', 'american-education-button');
    }
    for (const id of ['', 'unknown']) {
      await evaluate(`document.getElementById('spanish-polo-button').dataset.scenarioId=${JSON.stringify(id)}`);
      await click('spanish-polo-button');
      assert.match(await evaluate('document.getElementById("unavailable-message").textContent'), /hindi tugmang datos/);
      await chapterBack();
    }
    await evaluate("document.getElementById('spanish-polo-button').dataset.scenarioId='spanish-polo'");
    await seed([]);
    await click('spanish-polo-button'); await chapterBack();
    await screenshot('chapter-selection');
    await click('spanish-polo-button'); await screenshot('unavailable'); await chapterBack();
    for (const width of [360, 640]) {
      await size(width);
      assert.equal(await evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth'), true);
      await click('japanese-daily-life-button');
      assert.equal(await evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth'), true);
      await chapterBack();
      if (width === 360) await screenshot('360');
    }
    await command('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    assert.equal(await evaluate('matchMedia("(prefers-reduced-motion: reduce)").matches'), true);
    assert.equal(exceptions.length, 0);
    assert.equal(requests.some(x => /^https?:/.test(x)), false);
    const normalRequests = [...new Set(requests)];

    // Startup failure remains static, distinct from a bad individual chapter.
    await command('Emulation.setScriptExecutionDisabled', { value: true }); await load();
    assert.equal(await evaluate('document.getElementById("startup-fallback").hidden'), false);
    assert.equal(await evaluate('document.getElementById("historya-app").hidden'), true);
    await command('Emulation.setScriptExecutionDisabled', { value: false });
    for (const script of ['scenario-data.js', 'scenario-validation.js', 'scenario-registry.js', 'shell.js', 'story.js', 'navigation.js', 'init.js']) {
      await command('Network.setBlockedURLs', { urls: ['*' + script] }); await load();
      assert.equal(await evaluate('document.getElementById("startup-fallback").hidden'), false, 'missing ' + script);
      assert.equal(await evaluate('document.getElementById("historya-app").hidden'), true);
    }
    await command('Network.setBlockedURLs', { urls: [] });
    const injected = await command('Page.addScriptToEvaluateOnNewDocument', {
      source: 'Object.defineProperty(window,"HistoryaScenarioData",{get:function(){return {scenarios:null,approvals:[]}},set:function(){}});'
    });
    await load(); assert.equal(await evaluate('document.getElementById("startup-fallback").hidden'), false);
    await command('Page.removeScriptToEvaluateOnNewDocument', { identifier: injected.identifier });
    await load(); await screen('menu-screen', 'historya-title');
    assert.equal(await evaluate('document.getElementById("startup-fallback").hidden'), true);
    const result = { browser: name, version: version.product, result: 'PASS',
      checks: ['TASK-002 startup/failure recovery', 'TASK-003 routing/keyboard/focus',
        'three enabled registered slots', 'missing/unapproved/invalid/duplicate/version error isolation',
        'unknown/missing ID recovery', 'unapproved synthetic content never rendered; isolated matching test metadata opens introduction only',
        '360/640 CSS px reflow', 'reduced-motion setting', 'offline file://; zero external page requests'],
      requests: normalRequests };
    console.log(JSON.stringify(result));
    return result;
  } finally {
    if (socket) socket.close();
    child.kill();
  }
}

(async () => {
  await fs.mkdir(evidence, { recursive: true });
  const browsers = [];
  for (const [name, executable] of [
    ['chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe'],
    ['edge', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe']
  ]) browsers.push(await run(name, executable));
  const hashes = {};
  for (const file of ['index.html', 'styles/main.css', 'scripts/scenario-data.js',
    'scripts/scenario-validation.js', 'scripts/scenario-registry.js', 'scripts/shell.js',
    'scripts/story.js', 'scripts/navigation.js', 'scripts/init.js']) {
    hashes[file] = createHash('sha256').update(await fs.readFile(path.join(root, file))).digest('hex');
  }
  await fs.writeFile(path.join(evidence, 'task004-browser-results.json'), JSON.stringify({
    authorizationDate: '2026-10-28', verificationDate: '2026-10-29',
    command: 'node tests/browser-task004.cjs', os: os.release(),
    method: 'Headless Chrome/Edge, fresh profiles, CDP browser offline emulation before first local load; test processes use --no-sandbox for agent environment.',
    browsers, hashes,
    notRun: ['Full chapter gameplay: TASK-006 onward not authorized',
      'Actual completion-badge retention: TASK-008 does not exist yet; navigation does not create/reset completion state',
      'Image-file load fallback: not covered by this TASK-004 suite; see TASK-005 browser suite',
      'Authenticity of educator/source approvals: no approved scripts/records supplied',
      'Physical network disconnect / final ZIP school-device acceptance: later release QA',
      'Actual 200% browser zoom: effective 640 CSS px reflow tested only']
  }, null, 2) + '\n');
})().catch(error => { console.error(error.stack); process.exitCode = 1; });
