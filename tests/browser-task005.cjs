// Run: node tests/browser-task005.cjs
// Isolated synthetic content only. No runtime fixture, package, server or install.
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { pathToFileURL } = require('node:url');
const { openBrowser } = require('./helpers/browser.cjs');
const { makeDialogueScenario } = require('./fixtures/dialogue-synthetic.cjs');
const { withSyntheticReviewMetadata, label } = require('./fixtures/scenario-synthetic.cjs');
const root = path.join(__dirname, '..');
const evidence = path.join(__dirname, 'evidence');
const url = pathToFileURL(path.join(root, 'index.html')).href;

async function run(name, executable) {
  const b = await openBrowser(executable);
  const ev = b.evaluate;
  const click = id => ev(`document.getElementById(${JSON.stringify(id)}).click()`);
  const chapterBack = () => ev(`document.querySelector('[data-screen]:not([hidden]) [data-story-chapters]').click()`);
  async function screen(id, focusId) {
    assert.deepEqual(await ev(`[...document.querySelectorAll('[data-screen]')].filter(x=>!x.hidden).map(x=>x.id)`), [id]);
    assert.equal(await ev('document.activeElement.id'), focusId);
    assert.equal(await ev('!!document.activeElement.closest("[hidden]")'), false);
  }
  async function seed(records) {
    const approvals = records.map(withSyntheticReviewMetadata);
    await ev(`HistoryaScenarioData.scenarios.splice(0,Infinity,...${JSON.stringify(records)});
      HistoryaScenarioData.approvals.splice(0,Infinity,...${JSON.stringify(approvals)})`);
  }
  async function selection() {
    await ev(`document.querySelector('[data-screen]:not([hidden]) [data-chapters-return]').click()`);
  }
  async function noOverflow() {
    assert.equal(await ev('document.documentElement.scrollWidth <= document.documentElement.clientWidth'), true);
    assert.equal(await ev(`[...document.querySelectorAll('[data-screen]:not([hidden]) button')].every(x=>{
      const r=x.getBoundingClientRect();return r.left>=0 && r.right<=document.documentElement.clientWidth})`), true);
  }
  async function size(width) {
    await b.command('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
  }
  try {
    console.log(name + ': TASK-005 browser checks');
    await b.load(url);
    await screen('menu-screen', 'historya-title');
    await click('start-button');
    assert.equal(await ev('HistoryaScenarioData.scenarios.length'), 0);
    await click('spanish-polo-button'); await screen('unavailable-screen', 'unavailable-title');
    await selection();
    const slots = await ev('HistoryaScenarios.slots');
    const records = slots.map((slot, index) => makeDialogueScenario(slot, index + 1));
    await seed(records);

    for (let chapter = 0; chapter < records.length; chapter++) {
      const record = records[chapter];
      await click(record.id + '-button'); await screen('intro-screen', 'intro-title');
      assert.equal(await ev('document.getElementById("intro-title").textContent'), record.title);
      assert.equal(await ev('document.getElementById("intro-context").textContent'), record.introduction);
      assert.equal(await ev('document.getElementById("intro-objective").textContent'), record.objective);
      assert.match(await ev('document.getElementById("intro-period").textContent'), /Panahon/);
      await click('intro-back'); await screen('chapters-screen', record.id + '-button');
      await click(record.id + '-button'); await click('intro-next');
      for (let index = 0; index < record.dialogue.length; index++) {
        await screen('dialogue-screen', 'dialogue-title');
        assert.equal(await ev('document.getElementById("dialogue-title").textContent'), record.dialogue[index].speaker);
        assert.equal(await ev('document.getElementById("dialogue-text").textContent'), record.dialogue[index].text);
        assert.equal(await ev('document.getElementById("dialogue-progress").textContent'), `Bahagi ${index + 1} ng ${record.dialogue.length}`);
        await click('dialogue-next');
      }
      await screen('boundary-screen', 'boundary-title');
      assert.match(await ev('document.getElementById("boundary-screen").textContent'), /Hindi pa ito pagtatapos/);
      await click('boundary-back');
      for (let index = record.dialogue.length - 1; index >= 0; index--) {
        assert.equal(await ev('document.getElementById("dialogue-progress").textContent'), `Bahagi ${index + 1} ng ${record.dialogue.length}`);
        await click('dialogue-back');
      }
      await screen('intro-screen', 'intro-title'); await click('intro-back');
    }

    // Three-slide fixture for detailed keyboard, duplicate-event and exit checks.
    records[0] = makeDialogueScenario(slots[0], 3); await seed(records);
    await click('spanish-polo-button');
    await b.key('Tab', 'Tab', 9); assert.equal(await ev('document.activeElement.id'), 'intro-back');
    await b.key('Tab', 'Tab', 9); await b.key('Enter', 'Enter', 13);
    await screen('dialogue-screen', 'dialogue-title');
    await b.key('Tab', 'Tab', 9); assert.equal(await ev('document.activeElement.id'), 'dialogue-back');
    await b.key('Tab', 'Tab', 9); assert.equal(await ev('document.activeElement.id'), 'dialogue-next');
    await b.key('Enter', 'Enter', 13, true);
    assert.equal(await ev('document.getElementById("dialogue-progress").textContent'), 'Bahagi 1 ng 3');
    await b.key('Enter', 'Enter', 13);
    assert.equal(await ev('document.getElementById("dialogue-progress").textContent'), 'Bahagi 2 ng 3');
    await ev(`document.getElementById('dialogue-next').dispatchEvent(new MouseEvent('click',{bubbles:true,detail:2}))`);
    assert.equal(await ev('document.getElementById("dialogue-progress").textContent'), 'Bahagi 2 ng 3');
    await b.key('Tab', 'Tab', 9); await b.key(' ', 'Space', 32);
    assert.equal(await ev('document.getElementById("dialogue-progress").textContent'), 'Bahagi 1 ng 3');
    await chapterBack(); await screen('chapters-screen', 'spanish-polo-button');
    assert.equal(await ev('document.getElementById("dialogue-text").textContent'), '');
    await click('spanish-polo-button'); await screen('intro-screen', 'intro-title');
    await click('intro-next'); await click('dialogue-next');
    await ev(`document.querySelector('#dialogue-screen [data-story-menu]').click()`);
    await screen('menu-screen', 'historya-title');
    await click('start-button'); await click('spanish-polo-button');
    await screen('intro-screen', 'intro-title'); await click('intro-next');
    assert.equal(await ev('document.getElementById("dialogue-progress").textContent'), 'Bahagi 1 ng 3');
    await chapterBack();

    // Broken image files, absent references, and late image callbacks are safe.
    const mediaRecord = makeDialogueScenario(slots[0], 3);
    const credit = { creator: 'SYNTHETIC', source: 'SYNTHETIC TEST', license: 'SYNTHETIC TEST ONLY' };
    mediaRecord.assets = [
      { id: 'test-background', path: './tests/fixtures/nonexistent-background.png', alt: 'SYNTHETIC BACKGROUND', credit },
      { id: 'test-portrait', path: './tests/fixtures/nonexistent-portrait.png', alt: 'SYNTHETIC PORTRAIT', credit }
    ];
    Object.assign(mediaRecord.dialogue[0], { backgroundAssetId: 'test-background', portraitAssetId: 'test-portrait' });
    await seed([mediaRecord, records[1]]);
    await click('spanish-polo-button'); await click('intro-next');
    await b.wait(`[...document.querySelectorAll('#dialogue-screen .media-fallback')].every(x=>x.textContent.includes('Hindi maipakita'))`);
    assert.equal(await ev('[...document.querySelectorAll("#dialogue-screen img")].every(x=>x.hidden)'), true);
    assert.equal(await ev('document.getElementById("dialogue-text").textContent'), mediaRecord.dialogue[0].text);
    await b.screenshot(path.join(evidence, name + '-task005-missing-media.png'));
    await ev('window.testOldLoad = document.querySelector("#dialogue-background img").onload');
    await click('dialogue-next'); await ev('testOldLoad()');
    assert.equal(await ev('document.querySelector("#dialogue-background .media-fallback").hidden'), false);
    assert.equal(await ev('document.querySelector("#dialogue-background img").hasAttribute("src")'), false);
    await chapterBack();
    mediaRecord.assets.forEach(asset => { asset.path = './tests/fixtures/media-synthetic.svg'; });
    await seed([mediaRecord]);
    await click('spanish-polo-button'); await click('intro-next');
    await b.wait(`[...document.querySelectorAll('#dialogue-screen img')].every(x=>!x.hidden && x.naturalWidth===4)`);
    assert.equal(await ev('[...document.querySelectorAll("#dialogue-screen img")].every(x=>x.alt.startsWith("SYNTHETIC"))'), true);
    await chapterBack();

    // Markup stays text, and incomplete/unapproved content never gets rendered.
    const textOnly = makeDialogueScenario(slots[0], 3);
    textOnly.title = label + ' <img src=x onerror=window.testMarkupExecuted=true>';
    textOnly.dialogue[0].text += '<b>SYNTHETIC text, not markup</b>';
    textOnly.dialogue[0].backgroundAssetId = 'no-catalog-background';
    textOnly.dialogue[0].portraitAssetId = 'no-catalog-portrait';
    await seed([textOnly, records[1]]);
    await click('spanish-polo-button');
    assert.equal(await ev('document.querySelectorAll("#intro-title img").length'), 0);
    await click('intro-next');
    assert.equal(await ev('document.querySelectorAll("#dialogue-text b").length'), 0);
    assert.equal(await ev('window.testMarkupExecuted === undefined'), true);
    for (const failure of ['invalid-content', 'unapproved-content', 'version-mismatch']) {
      if (failure === 'invalid-content') await ev('delete HistoryaScenarioData.scenarios[0].history');
      if (failure === 'unapproved-content') await ev('HistoryaScenarioData.scenarios[0].review.status="NEEDS_REVIEW"');
      if (failure === 'version-mismatch') await ev('HistoryaScenarioData.scenarios[0].review.contentVersion="synthetic-v2";HistoryaScenarioData.approvals[0].contentVersion="synthetic-v2"');
      await click('dialogue-next'); await screen('unavailable-screen', 'unavailable-title');
      assert.equal(await ev('document.getElementById("dialogue-text").textContent'), '');
      await selection();
      await click('american-education-button'); await screen('intro-screen', 'intro-title'); await click('intro-back');
      await seed([textOnly, records[1]]);
      await click('spanish-polo-button'); await click('intro-next');
    }
    await chapterBack();
    const draft = makeDialogueScenario(slots[0]);
    await ev(`HistoryaScenarioData.scenarios.splice(0,Infinity,${JSON.stringify(draft)});HistoryaScenarioData.approvals.splice(0)`);
    await click('spanish-polo-button'); await screen('unavailable-screen', 'unavailable-title'); await selection();

    // Long Filipino text reflows on all new screens at 360 CSS px.
    await seed([makeDialogueScenario(slots[0], 3)]);
    await size(360); await click('spanish-polo-button'); await noOverflow();
    await b.screenshot(path.join(evidence, name + '-task005-intro-360.png'));
    await click('intro-next'); await noOverflow();
    await b.screenshot(path.join(evidence, name + '-task005-dialogue-360.png'));
    for (let i = 0; i < 3; i++) await click('dialogue-next');
    await screen('boundary-screen', 'boundary-title'); await noOverflow();
    await b.command('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    assert.equal(await ev('matchMedia("(prefers-reduced-motion: reduce)").matches'), true);
    await click('boundary-back'); await screen('dialogue-screen', 'dialogue-title');
    const colors = await ev(`({foreground:getComputedStyle(document.getElementById('dialogue-text')).color,
      background:getComputedStyle(document.querySelector('.dialogue-panel')).backgroundColor})`);
    function luminance(color) {
      const values = color.match(/\d+/g).slice(0,3).map(Number).map(x=>x/255).map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4);
      return values[0]*0.2126+values[1]*0.7152+values[2]*0.0722;
    }
    const contrast = (Math.max(luminance(colors.foreground),luminance(colors.background))+0.05)/
      (Math.min(luminance(colors.foreground),luminance(colors.background))+0.05);
    assert.ok(contrast>=4.5);
    assert.equal(b.exceptions.length, 0);
    assert.equal(b.requests.some(request => /^https?:/.test(request)), false);
    const appRequests = [...new Set(b.requests)];

    // Actual browser page zoom, configured only in this disposable test profile.
    await b.command('Emulation.clearDeviceMetricsOverride');
    await b.load(name === 'edge' ? 'edge://settings/appearance' : 'chrome://settings/appearance');
    const zoom = await ev('chrome.settingsPrivate.setDefaultZoom(2); new Promise(resolve=>chrome.settingsPrivate.getDefaultZoom(resolve))');
    assert.equal(zoom, 2);
    b.requests.length = 0; b.exceptions.length = 0;
    await b.load(url);
    const dimensions = await ev('({outerWidth,innerWidth,dpr:devicePixelRatio})');
    assert.ok(dimensions.dpr >= 1.99 && dimensions.innerWidth < dimensions.outerWidth / 1.8, JSON.stringify(dimensions));
    await seed([makeDialogueScenario(slots[0], 3)]);
    await click('start-button'); await click('spanish-polo-button'); await noOverflow();
    await click('intro-next'); await noOverflow();
    await b.screenshot(path.join(evidence, name + '-task005-200-percent.png'));
    for (let i = 0; i < 3; i++) await click('dialogue-next');
    await noOverflow(); await chapterBack();
    assert.equal(b.exceptions.length, 0);
    assert.equal(b.requests.some(request => /^https?:/.test(request)), false);

    await b.command('Network.setBlockedURLs', { urls: ['*story.js'] }); await b.load(url);
    assert.equal(await ev('document.getElementById("startup-fallback").hidden'), false);
    assert.equal(await ev('document.getElementById("historya-app").hidden'), true);
    await b.command('Network.setBlockedURLs', { urls: [] }); await b.load(url);
    await screen('menu-screen', 'historya-title');
    const result = { browser: name, version: b.version, result: 'PASS',
      checks: ['shared intro/dialogue across three slots and variable slide counts', 'bounded Next/Back and temporary noncompletion boundary',
        'keyboard/focus, held Enter, double-click and hidden controls', 'exit/re-entry and invalid/version-changed run recovery',
        'missing backgrounds/portraits, absent catalog references and late image callbacks', 'synthetic local image loads',
        'plain-text rendering', '360 CSS px reflow', 'actual 200% browser zoom', 'reduced-motion setting',
        'previous menu/registry gating and startup fallback', 'offline-emulated local files; no external app requests'],
      zoom: { factor: zoom, ...dimensions }, textContrastRatio: contrast, requests: appRequests };
    console.log(JSON.stringify(result));
    return result;
  } finally { await b.close(); }
}

(async () => {
  await fs.mkdir(evidence, { recursive: true });
  const browsers = [];
  for (const [name, executable] of [['chrome','C:/Program Files/Google/Chrome/Application/chrome.exe'],
    ['edge','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe']]) browsers.push(await run(name, executable));
  const hashes = {};
  for (const file of ['index.html','styles/main.css','scripts/scenario-data.js','scripts/scenario-validation.js',
    'scripts/scenario-registry.js','scripts/story.js','scripts/shell.js','scripts/navigation.js','scripts/init.js']) {
    hashes[file] = createHash('sha256').update(await fs.readFile(path.join(root,file))).digest('hex');
  }
  await fs.writeFile(path.join(evidence,'task005-browser-results.json'),JSON.stringify({
    authorizationDate:'2026-10-29', verificationDate:'2026-10-29', command:'node tests/browser-task005.cjs',
    os:os.release(), method:'Headless Chrome/Edge, disposable profiles, --no-sandbox for agent renderer compatibility, browser offline emulation before app launch. Synthetic test records injected only into isolated browser contexts; actual page zoom set through disposable browser settings.',
    browsers, hashes, notRun:['Real historical scripts/educator approval: none supplied',
      'Decisions, consequences, reflection, completion, badges or replay: TASK-006 onward not authorized',
      'Physical network-disconnected final ZIP on school hardware: later release verification']
  },null,2)+'\n');
})().catch(error=>{console.error(error.stack);process.exitCode=1;});
