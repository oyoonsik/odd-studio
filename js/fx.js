// 메인 히어로 효과: 첫 장면 글자 순차 등장 + PC 마우스 패럴랙스 (모바일·모션 줄이기에서는 끔)
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  let n = 0;
  document.querySelectorAll('.scroll-scene[data-scene="0"] .split-text span').forEach(function (el) {
    const t = el.textContent;
    el.textContent = '';
    el.setAttribute('aria-label', t);
    [...t].forEach(function (c) {
      const i = document.createElement('i');
      i.className = 'fx-ch';
      i.setAttribute('aria-hidden', 'true');
      i.style.setProperty('--i', n++);
      i.textContent = c;
      el.append(i);
    });
  });

  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const scenes = document.querySelectorAll('.scene-content');
  let tx = 0, ty = 0, cx = 0, cy = 0;
  addEventListener('mousemove', function (e) {
    tx = e.clientX / innerWidth - 0.5;
    ty = e.clientY / innerHeight - 0.5;
  }, { passive: true });
  (function loop() {
    cx += (tx - cx) * 0.07;
    cy += (ty - cy) * 0.07;
    if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.0005) {
      const v = -cx * 28 + 'px ' + -cy * 18 + 'px';
      scenes.forEach(function (s) { s.style.translate = v; });
    }
    requestAnimationFrame(loop);
  })();
})();
