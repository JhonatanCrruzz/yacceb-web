// Genera las páginas HTML del sitio a partir de assets/js/services.js.
// Uso:  node tools/build.mjs     (desde la carpeta yacceb-web)
import { readFileSync, writeFileSync, mkdirSync, existsSync, unlinkSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(readFileSync(join(ROOT, 'assets/js/services.js'), 'utf8'), ctx);
const Y = ctx.YACCEB;
// Con dominio propio la web vive en la raíz; sin él, en https://usuario.github.io/yacceb-web/
const B = Y.base;
const SITE = Y.domain ? `https://${Y.domain}` : Y.pagesUrl;
const S = Y.services;
const ICONS = readFileSync(join(ROOT, 'tools/icons.svg'), 'utf8')
  .replace('</defs></svg>', '<symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></symbol></defs></svg>');
const VERSION = Date.now().toString(36);

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ico = (id, cls = '') => `<svg${cls ? ` class="${cls}"` : ''} aria-hidden="true"><use href="#i-${id}"/></svg>`;
const wa = text => `https://wa.me/${Y.phone.replace('+', '')}?text=${encodeURIComponent(text)}`;
const townsShort = 'Villena, Elda, Alicante y Elche';
const townsSpan = `de ${Y.towns[0]} a ${Y.towns[Y.towns.length - 1]}`; // del primer pueblo al último
const full = s => s.longName || s.name;

function write(rel, html) {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log('  ✓', rel);
}

const LOGO = `<svg viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="10" fill="#d6f36a"/><path d="M8 17 17 9l9 8v9H8z" fill="none" stroke="#0c3b2a" stroke-width="2.6" stroke-linejoin="round"/><path d="M14 26v-6h6v6" fill="none" stroke="#0c3b2a" stroke-width="2.6"/></svg>`;

const ORG = {
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${SITE}/#empresa`,
  name: 'YACCEB Servicios Integrales',
  url: `${SITE}/`,
  telephone: Y.phoneIntl,
  email: Y.email,
  areaServed: Y.towns.map(t => ({ '@type': 'City', name: t })),
  knowsAbout: S.map(full)
};

function page({ path, title, description, body, jsonld, house = false, noindex = false }) {
  const canonical = `${SITE}${path}`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<meta name="theme-color" content="#0c3b2a">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="YACCEB Servicios Integrales">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<link rel="icon" href="${B}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Geist:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${B}assets/css/site.css?v=${VERSION}">
${jsonld ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...jsonld })}</script>` : ''}
</head>
<body>
${ICONS}
<a class="skip" href="#main">Saltar al contenido</a>
<header class="top">
  <div class="wrap">
    <a class="logo" href="${B}" aria-label="YACCEB Servicios Integrales, inicio">${LOGO}<span>YACCEB<small>Servicios integrales</small></span></a>
    <nav aria-label="Principal"><a href="${B}#servicios">Servicios</a><a href="${B}#como">Cómo trabajamos</a><a href="${B}#zona">Zona</a><a href="#presupuesto">Presupuesto</a></nav>
    <a class="btn btn-line" href="tel:${Y.phone}">${ico('phone')}${Y.phoneLabel}</a>
    <a class="btn btn-lime" href="${wa('Hola YACCEB, quiero pedir presupuesto.')}" target="_blank" rel="noopener">${ico('wa')}WhatsApp</a>
  </div>
</header>
<main id="main">
${body}
</main>
<footer><div class="wrap"><span>© <span data-year>2026</span> YACCEB Servicios Integrales · <a href="${B}privacidad/">Privacidad y aviso legal</a></span><span>${Y.towns.join(' · ')}</span></div></footer>
<a class="fab" href="${wa('Hola YACCEB, quiero pedir presupuesto.')}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${ico('wa')}</a>
<nav class="mbar" aria-label="Contacto rápido"><a class="call" href="tel:${Y.phone}">${ico('phone')}Llamar</a><a class="wa" href="${wa('Hola YACCEB, quiero pedir presupuesto.')}" target="_blank" rel="noopener">${ico('wa')}WhatsApp</a></nav>
<script src="${B}assets/js/services.js?v=${VERSION}"></script>
${house ? `<script src="${B}assets/js/house.js?v=${VERSION}"></script>` : ''}
<script src="${B}assets/js/site.js?v=${VERSION}"></script>
</body>
</html>
`;
}

/* ---------- bloques compartidos ---------- */
const steps = `
<section class="s" id="como">
  <div class="wrap">
    <h2 class="t">Pedirlo es más fácil que buscar siete profesionales.</h2>
    <div class="steps">
      <div class="step"><b>1</b><h3>Cuéntanos qué pasa</h3><p>Por WhatsApp, llamada o formulario. Si puedes, manda una foto.</p></div>
      <div class="step"><b>2</b><h3>Te damos presupuesto</h3><p>Valoramos el trabajo y te decimos qué hay que hacer.</p></div>
      <div class="step"><b>3</b><h3>Lo dejamos listo</h3><p>El mismo equipo se encarga, sea una avería o una reforma.</p></div>
    </div>
  </div>
</section>`;

const serviceGrid = (current, title = 'Siete oficios, un solo contacto.') => `
<section class="s" id="servicios"${current ? '' : ' style="padding-top:0"'}>
  <div class="wrap">
    <h2 class="t">${title}</h2>
    <div class="svc">
${S.map((s, i) => `      <a href="${B}${s.slug}/" class="${!current && i < 2 ? 'wide' : ''}${s.id === current ? ' here' : ''}"${s.id === current ? ' aria-current="page"' : ''}><span class="ic">${ico(s.id)}</span><div><h3>${s.name}</h3><p>${s.desc}</p><span class="go">Ver servicio ${ico('arrow')}</span></div></a>`).join('\n')}
    </div>
  </div>
</section>`;

const zone = `
<section class="s zone" id="zona">
  <div class="wrap">
    <div>
      <h2 class="t">De Villena a Elche, y alrededores.</h2>
      <p class="sub">Trabajamos en todo el Vinalopó y el área de Alicante. Si tu pueblo no aparece, pregúntanos.</p>
      <p style="margin-top:28px"><a class="btn btn-lime" href="${wa('Hola YACCEB, ¿trabajáis en mi zona? Estoy en ')}" target="_blank" rel="noopener">${ico('wa')}¿Llegáis a mi zona?</a></p>
    </div>
    <ol>
      <li><b>Villena</b> · Sax</li>
      <li><b>Elda</b> · Petrer</li>
      <li>Novelda · Monforte del Cid</li>
      <li class="hi">San Vicente del Raspeig</li>
      <li><b>Alicante</b> · <b>Elche</b></li>
    </ol>
  </div>
</section>`;

const quote = (current) => `
<section class="s" id="presupuesto">
  <div class="wrap quote">
    <div>
      <h2 class="t">Pide tu presupuesto.</h2>
      <p class="sub">Rellena el formulario o escríbenos directamente. Te contestamos lo antes posible.</p>
      <div class="contact">
        <a href="${wa('Hola YACCEB, quiero pedir presupuesto.')}" target="_blank" rel="noopener"><span>${ico('wa')}</span>${Y.phoneIntl}</a>
        <a href="tel:${Y.phone}"><span>${ico('phone')}</span>Llamar ahora</a>
        <a href="mailto:${Y.email}"><span>${ico('mail')}</span>${Y.email}</a>
      </div>
    </div>
    <form id="quote-form" method="POST" novalidate>
      <div class="full"><label for="f-servicio">¿Qué servicio necesitas?</label><select id="f-servicio" name="servicio" required><option value="">Elige un servicio</option>${S.map(s => `<option value="${s.id}"${s.id === current ? ' selected' : ''}>${full(s)}</option>`).join('')}<option value="otro">Otro / varios</option></select></div>
      <div><label for="f-nombre">Nombre</label><input id="f-nombre" name="nombre" autocomplete="name" required placeholder=" "></div>
      <div><label for="f-tel">Teléfono</label><input id="f-tel" name="telefono" type="tel" autocomplete="tel" required inputmode="tel" pattern="[0-9 +()-]{9,}" placeholder=" "></div>
      <div><label for="f-email">Correo <span style="font-weight:500;color:var(--mut)">(opcional)</span></label><input id="f-email" name="email" type="email" autocomplete="email" placeholder=" "></div>
      <div><label for="f-pob">Población</label><input id="f-pob" name="poblacion" list="pueblos" placeholder="Elda, Alicante…"><datalist id="pueblos">${Y.towns.map(t => `<option value="${t}">`).join('')}</datalist></div>
      <div class="full"><label for="f-msg">Describe el trabajo</label><textarea id="f-msg" name="mensaje" maxlength="1000" placeholder="Ej.: gotea el grifo de la cocina y hay humedad debajo del fregadero."></textarea></div>
      <div class="hp" aria-hidden="true"><label>No rellenar<input name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
      <label class="check"><input type="checkbox" name="privacidad" required> <span>He leído y acepto la <a href="${B}privacidad/">política de privacidad</a>.</span></label>
      <div class="send"><button type="submit">Enviar solicitud</button><a class="btn btn-lime" data-wa-form href="${wa('Hola YACCEB, quiero pedir presupuesto.')}" target="_blank" rel="noopener">${ico('wa')}Mejor por WhatsApp</a></div>
      <p class="status" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>`;

/* ---------- portada ---------- */
write('index.html', page({
  path: '/',
  title: `YACCEB Servicios Integrales · Fontanería, electricidad, climatización y reformas en ${townsShort}`,
  description: `Fontanería, electricidad, climatización, reformas, jardinería, pintura y frigoríficos para hogares, negocios y comunidades en ${Y.towns.join(', ')}. Pide presupuesto por WhatsApp.`,
  jsonld: ORG,
  house: true,
  body: `
<section class="hero">
  <div class="wrap">
    <div>
      <h1>¿Qué hay que arreglar <em>en casa?</em></h1>
      <p class="lede">Toca la casa o elige el oficio. Un solo equipo para siete servicios, en hogares, negocios y comunidades.</p>
      <div class="picker" role="group" aria-label="Elige un servicio" id="picker">
${S.map(s => `        <button type="button" data-id="${s.id}" aria-pressed="false">${ico(s.id)}${s.name}</button>`).join('\n')}
      </div>
      <p class="towns" aria-label="Zona de trabajo"><b>Villena</b> Sax <b>Elda</b> Petrer Novelda Monforte <b>Alicante</b> San Vicente <b>Elche</b></p>
    </div>
    <div class="stage" id="stage" data-mode="select" data-service="fontaneria">
      <div class="hw" id="hw"><svg class="house" id="house" role="img" aria-label="Ilustración de una casa con los siete servicios"></svg></div>
      <article class="card" id="card" aria-live="polite"></article>
    </div>
  </div>
</section>
${steps}
${serviceGrid(null)}
${zone}
${quote(null)}`
}));

/* ---------- páginas de servicio (mismas URLs que la web actual) ---------- */
for (const s of S) {
  const others = S.filter(o => o.id !== s.id);
  write(`${s.slug}/index.html`, page({
    path: `/${s.slug}/`,
    title: `${full(s)} en ${townsShort} · YACCEB`,
    description: `${s.intro} Trabajamos en ${Y.towns.join(', ')}. Pide presupuesto por WhatsApp o teléfono.`,
    house: true,
    jsonld: { '@type': 'Service', name: full(s), serviceType: full(s), description: s.intro, provider: ORG, areaServed: ORG.areaServed },
    body: `
<section class="hero svc-hero">
  <div class="wrap">
    <div>
      <a class="crumb" href="${B}#servicios">← Todos los servicios</a>
      <h1>${full(s)} <em>${townsSpan}.</em></h1>
      <p class="lede">${s.intro}</p>
      <div class="hero-cta">
        <a class="btn btn-lime" href="${wa(`Hola YACCEB, necesito presupuesto de ${s.name.toLowerCase()}.`)}" target="_blank" rel="noopener">${ico('wa')}Pedir presupuesto</a>
        <a class="btn btn-line" href="tel:${Y.phone}">${ico('phone')}Llamar</a>
      </div>
    </div>
    <div class="stage" id="stage" data-mode="link" data-service="${s.id}">
      <div class="hw" id="hw"><svg class="house" id="house" role="img" aria-label="Ilustración de ${s.name.toLowerCase()} en una casa"></svg></div>
    </div>
  </div>
</section>
<section class="s">
  <div class="wrap">
    <h2 class="t">Qué hacemos en ${s.name.toLowerCase()}.</h2>
    <ul class="does">
${s.items.map(i => `      <li>${ico('check')}${i}</li>`).join('\n')}
    </ul>
  </div>
</section>
${steps}
${serviceGrid(s.id, 'Y también nos encargamos de…')}
${zone}
${quote(s.id)}`
  }));
}

/* ---------- privacidad / aviso legal (plantilla a completar) ---------- */
write('privacidad/index.html', page({
  path: '/privacidad/',
  title: 'Privacidad y aviso legal · YACCEB',
  description: 'Política de privacidad y aviso legal de YACCEB Servicios Integrales.',
  body: `
<section class="s"><div class="wrap prose">
  <h1>Privacidad y aviso legal</h1>
  <p><span class="todo">Completa los datos marcados en amarillo antes de publicar la web.</span></p>
  <h2>Titular del sitio</h2>
  <p>YACCEB Servicios Integrales · Titular: <span class="todo">[nombre o razón social]</span> · NIF/CIF: <span class="todo">[NIF]</span> · Domicilio: <span class="todo">[dirección]</span> · Teléfono: ${Y.phoneIntl} · Correo: ${Y.email}</p>
  <h2>Qué datos recogemos y para qué</h2>
  <p>Cuando nos escribes por el formulario, WhatsApp, teléfono o correo, usamos tu nombre, teléfono, correo, población y la descripción del trabajo únicamente para responder a tu solicitud y preparar el presupuesto.</p>
  <h2>Base legal y conservación</h2>
  <p>Tratamos tus datos con tu consentimiento y para aplicar medidas precontractuales a petición tuya. Los conservamos mientras dure la relación y, después, el tiempo exigido por la ley.</p>
  <h2>Con quién se comparten</h2>
  <p>El formulario se envía a través de Formspree (Formspree Inc.), que nos reenvía el mensaje por correo. Si eliges WhatsApp, la conversación se gestiona en WhatsApp (Meta). No vendemos ni cedemos tus datos a terceros.</p>
  <h2>Tus derechos</h2>
  <p>Puedes pedir acceso, rectificación, supresión, oposición, limitación o portabilidad escribiendo a ${Y.email}. También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>
  <h2>Cookies</h2>
  <p>Esta web no usa cookies propias ni de analítica. Las tipografías se cargan desde Google Fonts.</p>
</div></section>`
}));

/* ---------- 404 ---------- */
write('404.html', page({
  path: '/404.html', noindex: true,
  title: 'Página no encontrada · YACCEB',
  description: 'La página que buscas no existe.',
  body: `
<section class="hero"><div class="wrap" style="display:block">
  <h1>Esta página <em>no existe.</em></h1>
  <p class="lede">Puede que el enlace sea antiguo. Elige un servicio o escríbenos directamente.</p>
  <div class="hero-cta"><a class="btn btn-lime" href="${B}">Ir al inicio</a><a class="btn btn-line" href="${wa('Hola YACCEB, quiero pedir presupuesto.')}" target="_blank" rel="noopener">${ico('wa')}WhatsApp</a></div>
</div></section>
${serviceGrid(null, 'Nuestros servicios')}`
}));

/* ---------- archivos de GitHub Pages / SEO ---------- */
const today = new Date().toISOString().slice(0, 10);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', ...S.map(s => `/${s.slug}/`), '/privacidad/'].map(p => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
if (Y.domain) write('CNAME', `${Y.domain}\n`); else if (existsSync(join(ROOT, 'CNAME'))) { unlinkSync(join(ROOT, 'CNAME')); console.log('  x CNAME eliminado (sin dominio propio todavía)'); }
write('.nojekyll', '');
write('favicon.svg', LOGO.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(' aria-hidden="true"', ''));
console.log('Listo.');
