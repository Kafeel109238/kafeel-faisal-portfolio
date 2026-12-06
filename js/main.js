/* Shared header, footer, scroll reveal, page transitions, contact form */
(function () {
    const S = window.SITE, pages = [['index', 'Home'], ['about', 'About'], ['graphic-design', 'Graphic Design'], ['web-development', 'Web Development'], ['certificates', 'Certificates'], ['contact', 'Contact']];
    const cur = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
    const logo = `<img src="${S.logo}" alt="KF logo" width="44" height="44" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'kf',textContent:'KF'}))">`;
    const links = pages.map(([p, n]) => `<a href="${p}.html"${p === cur ? ' class="on" aria-current="page"' : ''}>${n}</a>`).join('');
    const h = document.getElementById('site-header');
    h.innerHTML = `<div class="hd"><a class="brand" href="index.html" aria-label="Kafeel Faisal, Home">${logo}</a><nav id="nav" aria-label="Main">${links}</nav><a class="btn sm hide-m" href="contact.html">Let's Talk</a><button class="burger" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav"><i></i><i></i></button></div>`;
    const L = (v, l, u) => v ? `<a href="${u}">${l}</a>` : `<span class="ph">${l}: add in js/data.js</span>`;
    document.getElementById('site-footer').innerHTML = `<div class="ft"><div><img class="footer-logo" src="${S.logo}" alt="KF logo" width="54" height="54"><h3>Kafeel Faisal</h3><p>Creating meaningful digital experiences through thoughtful graphic design and modern web development.</p></div><div><h4>Quick Links</h4>${links.replace(' class="on" aria-current="page"', '')}</div><div><h4>Let's Connect</h4>${L(S.email, 'Email', 'mailto:' + S.email)}${L(S.instagram, 'Instagram', S.instagram)}${L(S.github, 'GitHub', S.github)}</div></div><div class="fb"><span>© <span id="yr"></span> Kafeel Faisal. Designed &amp; Developed by Kafeel Faisal.</span><button id="top" aria-label="Back to top">↑</button></div>`;
    document.getElementById('yr').textContent = new Date().getFullYear();
    document.getElementById('top').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
    const b = h.querySelector('.burger');
    addEventListener('scroll', () => h.classList.toggle('solid', scrollY > 20), { passive: true });
    b.onclick = () => b.setAttribute('aria-expanded', document.body.classList.toggle('menu'));
    h.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu')));
    const io = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target) } }), { threshold: .12 });
    window.observe = () => document.querySelectorAll('.rv:not(.in)').forEach(el => io.observe(el)); observe();
    document.body.classList.add('ready');
    document.addEventListener('click', e => { const a = e.target.closest('a[href$=".html"]'); if (!a || a.target || e.metaKey || e.ctrlKey || matchMedia('(prefers-reduced-motion:reduce)').matches) return; e.preventDefault(); document.body.classList.add('leaving'); setTimeout(() => location.href = a.href, 200) });
    addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('leaving') });
    const f = document.getElementById('cform');
    if (f) {
        const m = document.getElementById('fmsg'), bad = t => { m.className = 'err'; m.textContent = t };
        f.addEventListener('submit', async e => {
            e.preventDefault(); const d = new FormData(f);
            for (const k of ['name', 'email', 'subject', 'message']) if (!String(d.get(k)).trim()) return bad('Please fill in the ' + k + ' field.'), f.elements[k].focus();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.get('email'))) return bad('Enter a valid email address, like name@example.com.'), f.elements.email.focus();
            if (!S.formEndpoint) return bad('This form is not connected yet, so your message was not sent. Please use the contact details instead.');
            try { const r = await fetch(S.formEndpoint, { method: 'POST', body: d, headers: { Accept: 'application/json' } }); if (!r.ok) throw 0; m.className = 'ok'; m.textContent = 'Message sent. Thank you.'; f.reset() } catch { bad('Sending failed. Please try again later.') }
        });
        document.getElementById('cinfo').innerHTML = [['Email', S.email, 'mailto:' + S.email], ['Instagram', S.instagram, S.instagram], ['GitHub', S.github, S.github]].map(([n, v, u]) => `<li><b>${n}</b>${v ? `<a href="${u}">${v}</a>` : '<span class="ph">Add in js/data.js</span>'}</li>`).join('')
    }
})();
