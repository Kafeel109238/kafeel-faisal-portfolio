/* Motion: intro curtain, word reveals, mouse parallax, magnetic buttons, tilt, progress line */
(function () {
    const rm = matchMedia('(prefers-reduced-motion:reduce)').matches; if (rm) return;
    const d = document, b = d.body;
    /* intro: short, never blocks content */
    const c = d.createElement('div'); c.className = 'curtain'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = '<b data-t="KF">KF</b>'; b.prepend(c);
    setTimeout(() => b.classList.add('go'), 900); setTimeout(() => c.remove(), 2200);
    /* progress */
    const p = d.createElement('div'); p.className = 'prog'; b.append(p);
    addEventListener('scroll', () => p.style.transform = `scaleX(${scrollY / (d.documentElement.scrollHeight - innerHeight || 1)})`, { passive: true });
    /* split headings into words */
    d.querySelectorAll('main h1,main h2,.stmt').forEach(h => {
        if (h.children.length) return; let i = 0;
        h.innerHTML = h.textContent.split(' ').map(w => `<span class="sw"><span style="--i:${i++}">${w}</span></span>`).join(' ');
        h.setAttribute('aria-label', h.textContent); h.classList.add('split'); h.classList.remove('rv');
        if (!h.closest('.hero') && !h.closest('.pagehero')) new IntersectionObserver((e, o) => e.forEach(x => x.isIntersecting && (x.target.classList.add('in'), o.unobserve(x.target))), { threshold: .3 }).observe(h);
        else setTimeout(() => h.classList.add('in'), 1100)
    });
    /* hero mouse parallax + glow */
    const hero = d.querySelector('.hero');
    if (hero) hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        hero.style.setProperty('--px', (x - .5).toFixed(2)); hero.style.setProperty('--py', (y - .5).toFixed(2)); hero.style.setProperty('--mx', x * 100 + '%'); hero.style.setProperty('--my', y * 100 + '%')
    });
    /* magnetic buttons + card tilt (fine pointers only) */
    if (matchMedia('(pointer:fine)').matches) {
        d.querySelectorAll('.btn').forEach(el => { el.classList.add('mag'); el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)` }); el.addEventListener('mouseleave', () => el.style.transform = '') });
        d.addEventListener('mousemove', e => {
            const t = e.target.closest && e.target.closest('.card .th'); d.querySelectorAll('.card .th.t').forEach(x => { if (x !== t) { x.classList.remove('t'); x.style.transform = '' } });
            if (t) { t.classList.add('t'); const r = t.getBoundingClientRect(); t.style.transform = `perspective(800px) rotateY(${((e.clientX - r.left) / r.width - .5) * 6}deg) rotateX(${-((e.clientY - r.top) / r.height - .5) * 6}deg)` }
        })
    }
})();
/* click ripple on buttons */
document.addEventListener('click', e => { const b = e.target.closest('.btn,.filters button'); if (!b || matchMedia('(prefers-reduced-motion:reduce)').matches) return; const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2, i = document.createElement('i'); i.className = 'rip'; i.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`; b.style.position = b.style.position || 'relative'; b.append(i); setTimeout(() => i.remove(), 700) });
