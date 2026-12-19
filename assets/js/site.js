/* YACCEB · interacción de la casa, tarjeta de servicio y formulario */
(function () {
  const Y = window.YACCEB, H = window.YaccebHouse;
  const SERVICES = Y.services;
  const byId = id => SERVICES.find(s => s.id === id);
  const url = s => `${Y.base}${s.slug}/`;
  const waLink = text => `https://wa.me/${Y.phone.replace('+', '')}?text=${encodeURIComponent(text)}`;
  const waService = s => waLink(`Hola YACCEB, necesito presupuesto de ${s.name.toLowerCase()}.`);
  const ico = id => `<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;

  /* ---------- casa ---------- */
  const house = document.getElementById('house');
  if (house && H) {
    const stage = document.getElementById('stage');
    const hw = document.getElementById('hw');
    const card = document.getElementById('card');
    const picker = document.getElementById('picker');
    const mode = stage.dataset.mode || 'select';            // 'select' (portada) o 'link' (páginas de servicio)
    const initial = stage.dataset.service || 'fontaneria';
    const { html, vb } = H.buildHouse();
    house.setAttribute('viewBox', vb.map(n => n.toFixed(1)).join(' '));
    house.innerHTML = html;

    SERVICES.forEach(s => {
      const [ax, ay] = H.P(...H.ANCHOR[s.id]);
      const link = mode === 'link' && s.id !== initial;
      const h = document.createElement(link ? 'a' : 'button');
      h.className = 'hot';
      h.dataset.id = s.id;
      if (link) { h.href = url(s); h.setAttribute('aria-label', `Ver ${s.name}`); }
      else { h.type = 'button'; h.setAttribute('aria-label', s.name); h.setAttribute('aria-pressed', 'false'); }
      h.style.left = ((ax - vb[0]) / vb[2] * 100) + '%';
      h.style.top = ((ay - vb[1]) / vb[3] * 100) + '%';
      h.innerHTML = `<i></i><span>${s.name}</span>`;
      hw.append(h);
    });

    const formSelect = document.getElementById('f-servicio');

    function select(id) {
      const s = byId(id);
      if (!s) return;
      house.classList.add('focus');
      house.querySelectorAll('g.grp').forEach(g => g.classList.remove('on'));
      house.getBoundingClientRect(); // reinicia las animaciones
      house.querySelector(`g.grp[data-id="${id}"]`).classList.add('on');
      document.querySelectorAll('button[data-id]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
      if (card) {
        card.innerHTML = `<div class="k"><span>${ico(s.id)}</span><h2>${s.name}</h2></div><p>${s.desc}</p>
          <ul>${s.items.map(i => `<li>${i}</li>`).join('')}</ul>
          <a class="btn btn-dark" href="${waService(s)}" target="_blank" rel="noopener">${ico('wa')}Pedir presupuesto de ${s.name.toLowerCase()}</a>
          <a class="more" href="${url(s)}">Ver todo sobre ${s.name.toLowerCase()} →</a>`;
        card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
      }
      if (formSelect && mode === 'select') formSelect.value = s.id;
    }

    document.addEventListener('click', e => {
      const b = e.target.closest('button[data-id]');
      if (b) select(b.dataset.id);
    });
    select(initial);
  }

  /* ---------- formulario: Formspree o, si no está configurado, WhatsApp ---------- */
  const form = document.getElementById('quote-form');
  if (form) {
    const status = form.querySelector('.status');
    const btn = form.querySelector('button[type="submit"]');
    const configured = !/FORMSPREE_ID/.test(Y.formEndpoint);
    form.action = configured ? Y.formEndpoint : '';
    const say = (msg, kind) => { status.textContent = msg; status.dataset.kind = kind || ''; };

    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const d = Object.fromEntries(new FormData(form));
      if (d._gotcha) return; // anti-spam
      const s = byId(d.servicio);
      const text = `Hola YACCEB, quiero pedir presupuesto.\nServicio: ${s ? s.name : 'Otro'}\nNombre: ${d.nombre}\nTeléfono: ${d.telefono}` +
        (d.email ? `\nCorreo: ${d.email}` : '') + (d.poblacion ? `\nPoblación: ${d.poblacion}` : '') + (d.mensaje ? `\nTrabajo: ${d.mensaje}` : '');
      if (!configured) { window.open(waLink(text), '_blank', 'noopener'); say('Te hemos abierto WhatsApp con tu solicitud. Solo falta pulsar enviar.', 'ok'); return; }
      btn.disabled = true; say('Enviando…');
      try {
        const res = await fetch(Y.formEndpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.status);
        form.reset(); say('¡Recibido! Te contestamos lo antes posible.', 'ok');
      } catch (err) {
        say('No se ha podido enviar. Escríbenos por WhatsApp o llama al ' + Y.phoneLabel + '.', 'error');
      } finally { btn.disabled = false; }
    });

    const waBtn = form.querySelector('[data-wa-form]');
    if (waBtn) waBtn.addEventListener('click', e => {
      const sel = form.querySelector('#f-servicio').value;
      const s = byId(sel);
      waBtn.href = s ? waService(s) : waLink('Hola YACCEB, quiero pedir presupuesto.');
    });
  }

  /* ---------- año en el pie ---------- */
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
})();
