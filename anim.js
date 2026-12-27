// Movimento em profundidade conforme a rolagem.
(() => {
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const seg = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };

/* ---------- títulos: separa em letras que se movem com a rolagem ---------- */
const titulos = [...document.querySelectorAll('[data-letras]')].map(el => {
  const txt = el.textContent; el.setAttribute('aria-label', txt); el.textContent = '';
  const ls = []; txt.split(' ').forEach((p, i) => { if (i) el.append(' '); const w = document.createElement('span'); w.className = 'pl'; w.ariaHidden = 'true';
    [...p].forEach(c => { const s = document.createElement('span'); s.textContent = c; w.append(s); ls.push(s); }); el.append(w); });
  return { el, ls, u: -1 };
});
function letras(t, q) { if (Math.abs(q - t.u) < .001) return; t.u = q; const n = t.ls.length;
  t.ls.forEach((s, i) => { const k = 1 - seg(q, i / n * .6, i / n * .6 + .4), d = i % 2 ? 1 : -1;
    s.style.opacity = 1 - k; s.style.transform = k ? `perspective(700px) translate3d(${k * d * 26}px,${k * 70}px,${k * 330}px) rotateY(${k * d * 55}deg)` : 'none'; }); }
if (!calmo) {
  const fotos = [...document.querySelectorAll('.f img')], fachada = document.querySelector('#inicio .bg img');
  // profundidade: botões, cartões e fotos chegam de longe e assentam
  const itens = [...document.querySelectorAll('.lin,.cartao')];
  const topo = el => el.parentElement.getBoundingClientRect().top + el.offsetTop - el.parentElement.offsetTop; // posição sem a transformação
  let pedido = 0; const pagina = () => { pedido = 0; const h = innerHeight;
    if (scrollY < h) fachada.style.transform = `translate3d(0,${scrollY * .22}px,0) scale(${1 + scrollY / h * .12})`;
    titulos.forEach(t => letras(t, clamp((h * .98 - t.el.getBoundingClientRect().top) / (h * .42))));
    itens.forEach((el, i) => { const k = clamp((topo(el) - h * .7) / (h * .34)); if (k === el.k) return; el.k = k;
      el.style.transform = k ? `perspective(800px) translate3d(0,${k * 60}px,${-k * 260}px) rotateX(${-k * 38}deg)` : ''; el.style.opacity = 1 - k * .75; });
    fotos.forEach(f => { const r = f.parentElement.getBoundingClientRect(); if (r.top < h && r.bottom > 0) { const k = (r.top + r.height / 2 - h / 2) / h; const z = f.parentElement.classList.contains('larga') ? 1.12 : 1.28; f.style.transform = `translate3d(0,${-clamp(k, -1, 1) * (z - 1) * 46}%,0) scale(${z})`; } }); };
  const pedir = () => { pedido ||= requestAnimationFrame(pagina); };
  addEventListener('scroll', pedir, { passive: true }); addEventListener('resize', pedir); pagina();
}
})();
