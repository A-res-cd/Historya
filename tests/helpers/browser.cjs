// Small Node/CDP test helper. Uses installed browsers; no downloaded dependencies.
const { spawn } = require('node:child_process');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');

async function openBrowser(executable) {
  const profile = await fs.mkdtemp(path.join(os.tmpdir(), 'historya-task005-'));
  const child = spawn(executable, ['--headless=new', '--no-sandbox', '--disable-gpu',
    '--no-first-run', '--no-default-browser-check', '--window-size=1280,900',
    '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'], { windowsHide: true });
  let stderr = '';
  const endpoint = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error(stderr || 'Browser startup timeout')), 15000);
    child.on('error', error => { clearTimeout(timer); reject(error); });
    child.stderr.on('data', data => {
      stderr += data;
      const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) { clearTimeout(timer); resolve(match[1]); }
    });
  });
  const socket = new WebSocket(endpoint);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let sequence = 0;
  const pending = new Map();
  const events = [];
  const requests = [];
  const exceptions = [];
  socket.onmessage = event => {
    const message = JSON.parse(event.data);
    if (message.id) {
      const item = pending.get(message.id);
      if (!item) return;
      pending.delete(message.id); clearTimeout(item.timer);
      if (message.error) item.reject(Error(JSON.stringify(message.error)));
      else item.resolve(message.result);
    } else {
      if (message.method === 'Network.requestWillBeSent') requests.push(message.params.request.url);
      if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params);
      for (const item of [...events]) {
        if (item.method === message.method && item.sessionId === message.sessionId) {
          events.splice(events.indexOf(item), 1); clearTimeout(item.timer); item.resolve(message.params);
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

  async function evaluate(expression) {
    const result = await command('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  }
  async function load(url) {
    const loaded = new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(Error('Page load timeout')), 10000);
      events.push({ method: 'Page.loadEventFired', sessionId, resolve, timer });
    });
    await command('Page.navigate', { url }); await loaded;
  }
  async function key(key, code, virtual, repeat = false) {
    for (const type of ['keyDown', 'keyUp']) await command('Input.dispatchKeyEvent', {
      type, key, code, windowsVirtualKeyCode: virtual, nativeVirtualKeyCode: virtual, autoRepeat: repeat,
      ...(type === 'keyDown' && (key === 'Enter' || key === ' ') ? { text: key === 'Enter' ? '\r' : ' ' } : {})
    });
  }
  async function wait(expression) {
    await evaluate(`new Promise((resolve,reject)=>{let attempts=0;const timer=setInterval(()=>{
      if(${expression}){clearInterval(timer);resolve(true)}
      else if(++attempts>150){clearInterval(timer);reject(Error('Condition timeout'))}
    },20)})`);
  }
  async function screenshot(file) {
    // CDP capture bounds use device-independent pixels; native page zoom must
    // be included to avoid cropping the zoomed page to its CSS layout width.
    const bounds = await evaluate('({width:innerWidth*devicePixelRatio,height:document.documentElement.scrollHeight*devicePixelRatio})');
    const shot = await command('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: bounds.width, height: bounds.height, scale: 1 } });
    await fs.writeFile(file, Buffer.from(shot.data, 'base64'));
  }
  async function close() {
    try { await send('Browser.close'); } catch (_) { /* Browser may close before its response. */ }
    socket.close(); child.kill();
  }
  return { command, evaluate, load, key, wait, screenshot, close, version: version.product, requests, exceptions };
}

module.exports = { openBrowser };
