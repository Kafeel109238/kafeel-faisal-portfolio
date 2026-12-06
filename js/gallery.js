/* Renders galleries, filters and the project / certificate modal from data.js */
(function () {
    const q = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const img = (s, a, ph) => `<img src="${s}" alt="${esc(a)}" loading="lazy" onerror="this.style.display='none'">${ph ? '<span class="phl">Placeholder image</span>' : ''}`;
    let list = [], i = 0, kind = ''; const modal = q('#modal');
    const card = (p, n, k) => `<article class="card rv" data-i="${n}"><button class="open" aria-label="View ${esc(p.title)}"><div class="th" style="--r:${k === 'c' ? '4/3' : p.ratio || '4/3'}">${img(k === 'c' ? p.image : p.thumb, p.title, p.placeholder)}<em>View ${k === 'c' ? 'Certificate' : 'Project'}</em></div></button><h3>${esc(p.title)}</h3><p class="meta">${esc(k === 'c' ? p.org + (p.date ? ', ' + p.date : '') : p.cat)}</p>${k === 'c' ? '' : `<p>${esc(p.desc)}</p>`}</article>`;
    function render(el, d, k) { list = d; kind = k; el.innerHTML = d.map((p, n) => card(p, n, k)).join(''); observe() }
    function show(n) {
        i = (n + list.length) % list.length; const p = list[i], ims = (p.images || [p.image]).map(s => img(s, p.title, p.placeholder)).join(''); let h;
        if (kind === 'c') h = `<div class="mi">${ims}</div><h2>${esc(p.title)}</h2><p class="meta">${esc(p.org)}${p.date ? ', ' + esc(p.date) : ''}</p>${p.file ? `<p><a class="btn" href="${esc(p.file)}" target="_blank" rel="noopener">Open Original PDF</a></p>` : ''}`;
        else {
            h = `<div class="mi">${ims}</div><h2>${esc(p.title)}</h2><p class="meta">${esc(p.cat)}</p><p>${esc(p.desc)}</p>`;
            if (p.tools) h += `<p><b>Tools:</b> ${esc(p.tools)}</p>`;
            if (p.objective) h += `<h4>Main objective</h4><p>${esc(p.objective)}</p><h4>My contribution</h4><p>${esc(p.contribution)}</p><h4>Technologies</h4><p class="tags">${p.tech.map(t => `<span>${esc(t)}</span>`).join('')}</p>`;
            if (p.live) h += `<a class="btn" href="${esc(p.live)}" target="_blank" rel="noopener">Live Website</a>`
        }
        q('#mbody').innerHTML = h
    }
    const open = n => { show(n); modal.classList.add('open'); document.body.classList.add('lock'); q('#mclose').focus() }, close = () => { modal.classList.remove('open'); document.body.classList.remove('lock') };
    document.addEventListener('click', e => { if (!modal) return; const c = e.target.closest('.card'); if (c && e.target.closest('.open')) open(+c.dataset.i); if (e.target.closest('#mclose') || e.target === modal) close(); if (e.target.closest('#mprev')) show(i - 1); if (e.target.closest('#mnext')) show(i + 1) });
    addEventListener('keydown', e => { if (!modal || !modal.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1) });
    const g = q('#grid'); if (!g) return; const k = g.dataset.kind;
    if (k === 'g') {
        const f = q('#filters'); f.innerHTML = ['All', 'Branding & Identity', 'Social Media Design', 'Marketing Graphics', 'Other Graphic Design'].map((c, n) => `<button${n ? '' : ' class="on"'} data-c="${c}">${c}</button>`).join('');
        f.onclick = e => { const b = e.target.closest('button'); if (!b) return; f.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); const d = b.dataset.c === 'All' ? GRAPHIC : GRAPHIC.filter(p => p.cat === b.dataset.c); g.classList.add('swap'); setTimeout(() => { render(g, d, 'g'); if (!d.length) g.innerHTML = '<p>No projects in this category yet. Add one in js/data.js.</p>'; g.classList.remove('swap') }, 180) }; render(g, GRAPHIC, 'g')
    }
    else if (k === 'w') render(g, WEB, 'w'); else if (k === 'c') render(g, CERTS, 'c'); else if (k === 'home') render(g, GRAPHIC.slice(0, 3), 'g');
})();
