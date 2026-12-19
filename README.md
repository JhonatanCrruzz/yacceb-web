# YACCEB Servicios Integrales · web

Web estática (HTML, CSS y JavaScript, sin servidor) lista para GitHub Pages con el dominio **yacceb.es**.

## Qué hay en la carpeta

| Ruta | Qué es |
|---|---|
| `index.html` | Portada con la casa interactiva |
| `fontaneria/`, `electricidad/`, `climatizacion-y-calefaccion/`, `reformas-y-albanileria/`, `jardineria/`, `pintura-y-acabados/`, `mantenimiento-de-frigorificos/` | Una página por servicio, con **las mismas direcciones que la web actual** (no se pierden enlaces ni posiciones en Google) |
| `privacidad/` | Política de privacidad y aviso legal (**hay que completar los datos marcados en amarillo**) |
| `404.html` | Página de “no encontrada” |
| `assets/js/services.js` | **Todos los textos de servicios, teléfono, correo, pueblos y el enlace de Formspree** |
| `assets/js/house.js` | El dibujo de la casa y sus animaciones |
| `assets/js/site.js` | Interacción de la casa, tarjeta y formulario |
| `assets/css/site.css` | Estilos |
| `tools/build.mjs` | Genera las páginas HTML a partir de `services.js` |
| `CNAME`, `.nojekyll`, `sitemap.xml`, `robots.txt`, `favicon.svg` | Archivos para GitHub Pages y Google |

## Cambiar textos

1. Edita `assets/js/services.js` (servicios, teléfono, correo, pueblos).
2. Regenera las páginas (necesitas Node.js instalado):

```powershell
node tools/build.mjs
```

## 1 · Activar el formulario (Formspree, gratis hasta 50 envíos al mes)

1. Crea una cuenta en https://formspree.io con el correo `presupuestos@yacceb.es` y crea un formulario.
2. Copia su dirección (algo como `https://formspree.io/f/abcdwxyz`).
3. Pégala en `assets/js/services.js`, en `formEndpoint`, en lugar de `https://formspree.io/f/FORMSPREE_ID`.

Mientras no lo hagas, el formulario funciona igual pero **envía la solicitud por WhatsApp** con todos los datos ya escritos.

## 2 · Publicar en GitHub Pages (sin dominio propio)

Ahora mismo la web está preparada para verse en **https://jhonatancrruzz.github.io/yacceb-web/** (en `assets/js/services.js`, `domain` está vacío).

1. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `(root)`** y guarda.
2. Deja **Custom domain** vacío.
3. En 1–2 minutos la web aparece en la dirección de arriba.

## 3 · Más adelante: pasar a yacceb.es

1. En `assets/js/services.js` cambia `domain: ''` por `domain: 'yacceb.es'`.
2. Regenera y sube:

```powershell
node tools/build.mjs
git add -A
git commit -m "Usar el dominio yacceb.es"
git push
```

3. Esto crea el archivo `CNAME`. En **Settings → Pages → Custom domain** debería aparecer `yacceb.es` (si no, escríbelo y guarda).
4. Cambia el DNS en Hostinger (tabla de abajo) y, cuando GitHub emita el certificado, marca **Enforce HTTPS**.

### DNS en Hostinger (zona DNS de yacceb.es)

> ⚠️ **No borres los registros `MX` ni los `TXT` del correo** (SPF/DKIM). Si los borras, `presupuestos@yacceb.es` deja de recibir correo.

Borra los registros `A`/`AAAA` actuales de `@` (los que apuntan a Hostinger) y crea estos:

| Tipo | Nombre | Valor |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | `TU-USUARIO.github.io` |

Los cambios de DNS pueden tardar desde minutos hasta 24–48 horas. Recomendado: verifica el dominio en GitHub (**Settings de tu cuenta → Pages → Add a domain**) para que nadie más pueda usarlo.

Cuando la nueva web esté funcionando, ya puedes dar de baja el WordPress de Hostinger (el correo es independiente si mantienes los registros MX).

## Antes de publicar

- [ ] Completar los datos legales en `privacidad/index.html` (titular, NIF, dirección) — o mejor en `tools/build.mjs` y regenerar.
- [ ] Pegar el enlace de Formspree en `assets/js/services.js`.
- [ ] Revisar los textos de “Cómo trabajamos” (3 pasos) en `tools/build.mjs`.
- [ ] Opcional: alojar las tipografías en la propia web en lugar de Google Fonts (mejor para privacidad/RGPD).

## Probar en local

```powershell
py -m http.server 8000
```

y abre http://localhost:8000
