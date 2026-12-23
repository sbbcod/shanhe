/* loaded when the address ends in ?fps. it draws nothing over the game, ever: it counts quietly while a run is being played,
   and what it found is the last thing on the pause screen */
(() => {
  const out = document.createElement('p');
  out.style.cssText = 'color:#5a4a34;font:500 13px/1.5 system-ui,sans-serif;white-space:pre-wrap';
  document.getElementById('pz').append(out);
  const cv = document.getElementById('c'), gl = cv && cv.getContext('webgl2'), x = gl && gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = gl ? String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)).replace(/^ANGLE \(|\)$/g, '').slice(0, 44) : '?';
  const NEED = 60; let last = 0, ms = 0, all = [], done = '', was = '';
  const low = a => { const s = [...a].sort((p, q) => q - p), n = Math.max(1, Math.round(s.length / 100)); return 1000 / (s.slice(0, n).reduce((p, q) => p + q, 0) / n); };
  const avg = a => 1000 * a.length / a.reduce((p, q) => p + q, 0);
  // 100% = as sharp as the game ever draws on this screen; it lowers itself when frames come late
  const sharp = () => Math.round(cv.width / innerWidth / Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.3e6 / (innerWidth * innerHeight))) * 100);
  const say = () => { out.textContent = done || `帧率还在计：再玩 ${Math.ceil(NEED - ms / 1000)} 秒，回到这一页看结果`; };
  const tick = t => {
    requestAnimationFrame(tick);
    const d = t - last; last = t;
    let mode = ''; try { mode = st; } catch (e) {}
    if (mode !== was) { was = mode; if (mode === 'pause') say(); }
    if (done || mode !== 'play' || d > 1000 || d <= 0) return;
    all.push(d); ms += d;
    if (ms >= NEED * 1000) done = `一分钟帧率：平均 ${avg(all).toFixed(0)} 帧，最卡的 1% ${low(all).toFixed(0)} 帧\n清晰度 ${sharp()}%　画面 ${cv.width}×${cv.height}\n${gpu}`;
  };
  requestAnimationFrame(tick);
})();
