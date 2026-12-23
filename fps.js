/* loaded when the address ends in ?fps. it only counts while a run is being played */
(() => {
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:50%;top:calc(64px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:99999;background:rgba(18,16,24,.82);color:#f3e7ca;font:600 14px/1.5 system-ui,sans-serif;padding:6px 12px;border-radius:8px;pointer-events:none;white-space:pre;text-align:center';
  document.body.append(box);
  const cv = document.getElementById('c'), gl = cv && cv.getContext('webgl2'), x = gl && gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = gl ? String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)).replace(/^ANGLE \(|\)$/g, '').slice(0, 44) : '?';
  const NEED = 60; let last = 0, sec = [], all = [], done = '';
  const low = a => { const s = [...a].sort((p, q) => q - p), n = Math.max(1, Math.round(s.length / 100)); return 1000 / (s.slice(0, n).reduce((p, q) => p + q, 0) / n); };
  const avg = a => 1000 * a.length / a.reduce((p, q) => p + q, 0);
  // 100% = as sharp as the game ever draws on this screen; it lowers itself when frames come late
  const sharp = () => Math.round(cv.width / innerWidth / Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.3e6 / (innerWidth * innerHeight))) * 100);
  const tick = t => {
    requestAnimationFrame(tick);
    const d = t - last; last = t;
    let on = false; try { on = st === 'play'; } catch (e) {}
    if (!on || d > 1000 || d <= 0) return;
    sec.push(d); if (!done) all.push(d);
    if (sec.reduce((p, q) => p + q, 0) < 500) return;
    const now = avg(sec); sec = [];
    const total = all.reduce((p, q) => p + q, 0) / 1000;
    if (!done && total >= NEED) done = `一分钟结果：平均 ${avg(all).toFixed(0)} 帧，最卡的 1% ${low(all).toFixed(0)} 帧\n清晰度 ${sharp()}%　画面 ${cv.width}×${cv.height}\n${gpu}\n截图这一块就行`;
    box.textContent = done || `${now.toFixed(0)} 帧　清晰度 ${sharp()}%　还差 ${Math.ceil(NEED - total)} 秒`;
  };
  box.textContent = '开始一局就会计帧率';
  requestAnimationFrame(tick);
})();
