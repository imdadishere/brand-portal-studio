// Drives the Chrome, Edge, Brave or Chromium that is already installed, without packages. Needs Node 22 or newer.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export function findBrowser() {
  const env = process.env, win = ['Google/Chrome/Application/chrome.exe', 'Microsoft/Edge/Application/msedge.exe', 'BraveSoftware/Brave-Browser/Application/brave.exe', 'Chromium/Application/chrome.exe'];
  return [env.CHROME, ...[env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA].filter(Boolean).flatMap((p) => win.map((x) => join(p, x))),
    ...['Google Chrome', 'Microsoft Edge', 'Brave Browser', 'Chromium'].map((n) => `/Applications/${n}.app/Contents/MacOS/${n}`), '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge', '/snap/bin/chromium'].find((p) => p && existsSync(p));
}
export async function launch() {
  if (typeof WebSocket === 'undefined') throw new Error('this needs Node 22 or newer');
  const app = findBrowser(); if (!app) throw new Error('no Chrome, Edge, Brave or Chromium found. Set CHROME to its path');
  const mine = 'brand-portal-studio-'; for (const d of readdirSync(tmpdir())) if (d.startsWith(mine)) try { if (Date.now() - statSync(join(tmpdir(), d)).mtimeMs > 36e5) rmSync(join(tmpdir(), d), { recursive: true, force: true }); } catch { /* still in use */ }      // what a broken-off run left behind more than an hour ago
  const profile = mkdtempSync(join(tmpdir(), mine)), flags = ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-background-networking', '--disable-component-update', '--disable-sync', '--disable-domain-reliability', '--disable-client-side-phishing-detection', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE localhost',      // it never leaves this computer, not even for its own updates
     '--hide-scrollbars', '--force-color-profile=srgb', '--mute-audio'];
  if (process.getuid?.() === 0) flags.push('--no-sandbox');         // inside a container, where the browser runs as root
  const child = spawn(app, [...flags, 'about:blank'], { stdio: 'ignore' }), port = join(profile, 'DevToolsActivePort'), calls = new Map(), hear = new Map(); let seq = 0;
  process.on('exit', () => { if (child.exitCode === null) child.kill(); });     // a script that breaks off must not leave a browser behind
  for (let i = 0; i < 150 && !existsSync(port); i++) await wait(100); await wait(100);
  const [p, path] = readFileSync(port, 'utf8').split('\n'), ws = new WebSocket(`ws://127.0.0.1:${p}${path.trim()}`); await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(new Error('the browser did not answer')); });
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (!m.id) { hear.get(m.sessionId)?.(m); return; } const c = calls.get(m.id); calls.delete(m.id); if (m.error) c[1](new Error(c[2] + ': ' + m.error.message)); else c[0](m.result); };
  ws.onclose = () => { for (const c of calls.values()) c[1](new Error('the browser closed')); calls.clear(); };
  const send = (method, params = {}, sessionId) => new Promise((ok, no) => { const id = ++seq; calls.set(id, [ok, no, method]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
  return {
    send,
    async tab(w, h, touch) {
      const { targetId } = await send('Target.createTarget', { url: 'about:blank' }), { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true }), S = (m, a) => send(m, a, sessionId);
      await S('Page.enable'); await S('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: !!touch });
      return { S, on: (fn) => hear.set(sessionId, fn), shot: async (quality = 82) => { for (let go = 0; ; go++) try { return Buffer.from((await S('Page.captureScreenshot', { format: 'jpeg', quality })).data, 'base64'); } catch (e) { if (go > 1) throw e; await wait(600); } },      // a busy computer sometimes needs a second try
         close: () => send('Target.closeTarget', { targetId }) };
    },
    async close() { try { await Promise.race([send('Browser.close'), wait(1500)]); } catch { /* already gone */ } await wait(300); if (child.exitCode === null) child.kill(); for (let i = 0; i < 8; i++) { try { rmSync(profile, { recursive: true, force: true }); return; } catch { await wait(300); } } }
  };
}
