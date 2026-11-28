const ADMIN_STYLES = `
:root {
  --vino: #6e1423;
  --vino-oscuro: #4a0f18;
  --dorado: #c9a227;
  --crema: #faf3e0;
  --texto: #2c2420;
  --texto-suave: #5a4f47;
  --borde: #e8ddc2;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: "Montserrat", "Segoe UI", sans-serif;
  background: var(--crema);
  color: var(--texto);
}
.admin-header {
  background: linear-gradient(120deg, var(--vino-oscuro), var(--vino));
  color: #fff;
  padding: 22px 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}
.admin-header h1 {
  font-family: "Playfair Display", serif;
  font-size: 1.3rem;
  margin: 0;
}
.admin-header-acciones {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.admin-header a {
  color: var(--crema);
  text-decoration: none;
  font-size: 0.85rem;
  border: 1px solid rgba(250,243,224,0.4);
  padding: 8px 16px;
  border-radius: 50px;
}
.admin-nav {
  background: #fff;
  border-bottom: 1px solid var(--borde);
  padding: 0 32px;
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}
.admin-nav a {
  display: inline-block;
  padding: 14px 18px;
  text-decoration: none;
  color: var(--texto-suave);
  font-size: 0.88rem;
  font-weight: 600;
  border-bottom: 3px solid transparent;
}
.admin-nav a.activo {
  color: var(--vino);
  border-bottom-color: var(--dorado);
}
.admin-wrap {
  max-width: 980px;
  margin: 0 auto;
  padding: 40px 24px 80px;
}
.admin-wrap.ancho {
  max-width: 1180px;
}
.resumen-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 30px;
}
.resumen-tarjeta {
  background: #fff;
  border-radius: 14px;
  padding: 18px 20px;
  box-shadow: 0 8px 20px rgba(74,15,24,0.08);
  border-left: 4px solid var(--dorado);
}
.resumen-tarjeta .etiqueta {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--texto-suave);
  font-weight: 700;
  margin-bottom: 8px;
}
.resumen-tarjeta .valor {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--vino);
}
.admin-card {
  background: #fff;
  border-radius: 16px;
  padding: 28px 30px;
  margin-bottom: 26px;
  box-shadow: 0 10px 30px rgba(74,15,24,0.1);
  border-top: 4px solid var(--dorado);
}
.admin-card-encabezado {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
}
.admin-card h2 {
  font-family: "Playfair Display", serif;
  color: var(--vino);
  font-size: 1.15rem;
  margin: 0 0 6px;
}
.admin-card p.ayuda {
  color: var(--texto-suave);
  font-size: 0.85rem;
  margin: 0 0 18px;
}
.marca-tiempo {
  font-size: 0.75rem;
  color: var(--texto-suave);
  background: var(--crema);
  padding: 5px 12px;
  border-radius: 50px;
  white-space: nowrap;
}
label {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--texto-suave);
  margin-bottom: 6px;
  margin-top: 14px;
}
input[type=text], input[type=password], input[type=email], textarea, select {
  width: 100%;
  padding: 11px 14px;
  border-radius: 8px;
  border: 1px solid #ddd0b8;
  font-family: inherit;
  font-size: 0.92rem;
}
textarea { min-height: 80px; resize: vertical; }
.switch-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 14px;
}
.switch-row input { width: 20px; height: 20px; }
.switch-row span { font-size: 0.92rem; font-weight: 600; }
.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
button {
  margin-top: 20px;
  background: linear-gradient(135deg, #e3c565, var(--dorado));
  color: var(--vino-oscuro);
  border: none;
  padding: 13px 26px;
  border-radius: 50px;
  font-weight: 700;
  cursor: pointer;
  font-size: 0.9rem;
}
button.secundario {
  background: var(--vino);
  color: #fff;
}
button.peligro {
  background: #a32626;
  color: #fff;
}
a.boton-enlace {
  display: inline-block;
  margin-top: 20px;
  background: var(--vino);
  color: #fff;
  text-decoration: none;
  padding: 13px 26px;
  border-radius: 50px;
  font-weight: 700;
  font-size: 0.9rem;
}
.acciones-fila {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  align-items: center;
}
.aviso {
  padding: 14px 18px;
  border-radius: 10px;
  margin-bottom: 20px;
  font-size: 0.88rem;
}
.aviso.ok { background: #e4f3e7; color: #1f6d3a; }
.aviso.error { background: #fbe4e4; color: #a32626; }
.estado-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 50px;
}
.estado-badge.activo { background: #fbe4e4; color: #a32626; }
.estado-badge.inactivo { background: #e4f3e7; color: #1f6d3a; }
.actividad-lista {
  list-style: none;
  margin: 0;
  padding: 0;
}
.actividad-lista li {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--borde);
  font-size: 0.86rem;
}
.actividad-lista li:last-child { border-bottom: none; }
.actividad-lista .mensaje { color: var(--texto); }
.actividad-lista .fecha { color: var(--texto-suave); white-space: nowrap; font-size: 0.78rem; }
.vacio { color: var(--texto-suave); font-size: 0.86rem; font-style: italic; }
.editor-barra {
  display: flex;
  gap: 14px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 18px;
}
.editor-barra select { width: auto; min-width: 280px; }
.editor-textarea {
  width: 100%;
  min-height: 560px;
  font-family: "Fira Code", "Consolas", monospace;
  font-size: 0.86rem;
  line-height: 1.55;
  background: #1f1b16;
  color: #f1e9d2;
  border: 1px solid var(--vino-oscuro);
  border-radius: 10px;
  padding: 18px;
  resize: vertical;
  tab-size: 4;
}
.editor-aviso {
  font-size: 0.8rem;
  color: var(--texto-suave);
  margin: 0 0 16px;
}
.login-wrap {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.login-card {
  background: #fff;
  border-radius: 18px;
  padding: 44px 38px;
  width: 100%;
  max-width: 380px;
  box-shadow: 0 20px 50px rgba(74,15,24,0.18);
  border-top: 5px solid var(--dorado);
}
.login-card h1 {
  font-family: "Playfair Display", serif;
  color: var(--vino);
  font-size: 1.3rem;
  margin: 0 0 4px;
}
.login-card p {
  color: var(--texto-suave);
  font-size: 0.85rem;
  margin: 0 0 20px;
}
.imagenes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}
.imagen-tarjeta {
  border: 1px solid var(--borde);
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
}
.imagen-tarjeta .miniatura {
  height: 140px;
  background: var(--crema);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.imagen-tarjeta .miniatura img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
.imagen-tarjeta .info {
  padding: 12px 14px;
}
.imagen-tarjeta .info .nombre {
  font-size: 0.8rem;
  font-weight: 700;
  word-break: break-all;
  margin-bottom: 4px;
}
.imagen-tarjeta .info .detalle {
  font-size: 0.72rem;
  color: var(--texto-suave);
  margin-bottom: 10px;
}
.imagen-tarjeta .info form {
  margin: 0;
}
.imagen-tarjeta .info input[type=file] {
  font-size: 0.72rem;
  margin-top: 6px;
}
.imagen-tarjeta .info button {
  margin-top: 8px;
  padding: 7px 14px;
  font-size: 0.75rem;
  width: 100%;
}
.historial-lista {
  list-style: none;
  margin: 0;
  padding: 0;
}
.historial-lista li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--borde);
}
.historial-lista li:last-child { border-bottom: none; }
.historial-lista .detalle-entrada { font-size: 0.86rem; }
.historial-lista .detalle-entrada .etiqueta-cambio { font-weight: 700; color: var(--vino); }
.historial-lista .detalle-entrada .fecha { display: block; font-size: 0.76rem; color: var(--texto-suave); margin-top: 2px; }
.historial-lista form { margin: 0; }
.historial-lista button { margin-top: 0; padding: 8px 18px; font-size: 0.78rem; white-space: nowrap; }
.versiones-lista {
  list-style: none;
  margin: 10px 0 0;
  padding: 0;
}
.versiones-lista li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid var(--borde);
  font-size: 0.8rem;
}
.versiones-lista li:last-child { border-bottom: none; }
.versiones-lista form { margin: 0; }
.versiones-lista button { margin-top: 0; padding: 6px 14px; font-size: 0.74rem; }
.CodeMirror {
  border: 1px solid var(--vino-oscuro);
  border-radius: 10px;
  font-family: "Fira Code", "Consolas", monospace;
  font-size: 0.86rem;
}
@media (max-width: 760px) {
  .resumen-grid { grid-template-columns: repeat(2, 1fr); }
  .grid-2 { grid-template-columns: 1fr; }
}
`;

function escapeHtml(valor) {
  return String(valor === undefined || valor === null ? "" : valor)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatearFecha(iso) {
  if (!iso) return "Sin cambios registrados";
  try {
    return new Date(iso).toLocaleString("es-MX", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch (err) {
    return iso;
  }
}

function ultimaActualizacionGlobal(config) {
  const valores = Object.values((config.meta && config.meta.updatedAt) || {});
  if (!valores.length) return null;
  return valores.sort().slice(-1)[0];
}

function page(title, body) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${ADMIN_STYLES}</style>
</head>
<body>
${body}
</body>
</html>`;
}

function loginPage(error) {
  const errorHtml = error ? `<div class="aviso error">${escapeHtml(error)}</div>` : "";
  return page("Acceso administrador | Seminario Conciliar de Yucatán", `
<div class="login-wrap">
<div class="login-card">
<h1>Panel de administración</h1>
<p>Seminario Conciliar de Yucatán</p>
${errorHtml}
<form method="POST" action="/admin/login">
<label for="password">Contraseña</label>
<input type="password" id="password" name="password" required autofocus>
<button type="submit">Entrar</button>
</form>
</div>
</div>
`);
}

function checkbox(name, checked) {
  return `<input type="checkbox" id="${name}" name="${name}" ${checked ? "checked" : ""}>`;
}

function encabezadoAdmin(seccionActiva) {
  return `
<header class="admin-header">
<h1>Panel de administración</h1>
<div class="admin-header-acciones">
<a href="/" target="_blank">Ver sitio</a>
<a href="/admin/logout">Cerrar sesión</a>
</div>
</header>
<nav class="admin-nav">
<a href="/admin" class="${seccionActiva === "panel" ? "activo" : ""}">Panel</a>
<a href="/admin/editor" class="${seccionActiva === "editor" ? "activo" : ""}">Editor de código</a>
<a href="/admin/imagenes" class="${seccionActiva === "imagenes" ? "activo" : ""}">Imágenes</a>
<a href="/admin/historial" class="${seccionActiva === "historial" ? "activo" : ""}">Historial</a>
<a href="/admin/seguridad" class="${seccionActiva === "seguridad" ? "activo" : ""}">Seguridad</a>
</nav>
`;
}

function marcaTiempo(config, seccion) {
  const iso = config.meta && config.meta.updatedAt ? config.meta.updatedAt[seccion] : null;
  return `<span class="marca-tiempo">Última actualización: ${escapeHtml(formatearFecha(iso))}</span>`;
}

function dashboardPage(config, flash) {
  const flashHtml = flash
    ? `<div class="aviso ${flash.type}">${escapeHtml(flash.message)}</div>`
    : "";
  const estado = config.maintenanceMode
    ? '<span class="estado-badge activo">En mantenimiento</span>'
    : '<span class="estado-badge inactivo">En línea</span>';
  const banner = config.bannerEnabled
    ? '<span class="estado-badge activo">Banner activo</span>'
    : '<span class="estado-badge inactivo">Banner apagado</span>';
  const totalCambios = (config.activityLog || []).length;
  const actividadHtml = (config.activityLog || []).length
    ? `<ul class="actividad-lista">${config.activityLog
        .map(
          (entrada) =>
            `<li><span class="mensaje">${escapeHtml(entrada.message)}</span><span class="fecha">${escapeHtml(
              formatearFecha(entrada.at)
            )}</span></li>`
        )
        .join("")}</ul>`
    : '<p class="vacio">Todavía no hay actividad registrada.</p>';

  return page("Panel de administración | Seminario Conciliar de Yucatán", `
${encabezadoAdmin("panel")}
<div class="admin-wrap">
${flashHtml}

<div class="resumen-grid">
<div class="resumen-tarjeta"><div class="etiqueta">Estado del sitio</div><div class="valor">${estado}</div></div>
<div class="resumen-tarjeta"><div class="etiqueta">Banner</div><div class="valor">${banner}</div></div>
<div class="resumen-tarjeta"><div class="etiqueta">Último cambio</div><div class="valor">${escapeHtml(
    formatearFecha(ultimaActualizacionGlobal(config))
  )}</div></div>
<div class="resumen-tarjeta"><div class="etiqueta">Cambios registrados</div><div class="valor">${totalCambios}</div></div>
<div class="resumen-tarjeta"><div class="etiqueta">Acceso anterior</div><div class="valor">${escapeHtml(
    formatearFecha(config.loginSecurity && config.loginSecurity.accesoAnterior)
  )}</div></div>
</div>

<div class="admin-card">
<div class="admin-card-encabezado">
<div>
<h2>Estado del sitio</h2>
<p class="ayuda">Al activar el mantenimiento, todos los visitantes verán el mensaje que definas aquí. Tu sesión de administrador seguirá viendo el sitio normalmente.</p>
</div>
${marcaTiempo(config, "mantenimiento")}
</div>
<form method="POST" action="/admin/config/mantenimiento">
<div class="switch-row">
${checkbox("maintenanceMode", config.maintenanceMode)}
<span>Poner el sitio en mantenimiento / fuera de servicio</span>
</div>
<label for="maintenanceMessage">Mensaje que verán los visitantes</label>
<textarea id="maintenanceMessage" name="maintenanceMessage">${escapeHtml(config.maintenanceMessage)}</textarea>
<button type="submit">Guardar estado del sitio</button>
</form>
</div>

<div class="admin-card">
<div class="admin-card-encabezado">
<div>
<h2>Banner de anuncio</h2>
<p class="ayuda">Muestra un mensaje destacado en la parte superior de todas las páginas (por ejemplo, avisos de la Súper Kermés o del Vocafest).</p>
</div>
${marcaTiempo(config, "banner")}
</div>
<form method="POST" action="/admin/config/banner">
<div class="switch-row">
${checkbox("bannerEnabled", config.bannerEnabled)}
<span>Mostrar banner de anuncio</span>
</div>
<label for="bannerMessage">Texto del banner</label>
<input type="text" id="bannerMessage" name="bannerMessage" value="${escapeHtml(config.bannerMessage)}">
<button type="submit">Guardar banner</button>
</form>
</div>

<div class="admin-card">
<div class="admin-card-encabezado">
<div>
<h2>Información de contacto</h2>
<p class="ayuda">Estos datos se muestran en las páginas de Contacto y Donativos.</p>
</div>
${marcaTiempo(config, "contacto")}
</div>
<form method="POST" action="/admin/config/contacto">
<div class="grid-2">
<div>
<label for="phoneMayor">Seminario Mayor</label>
<input type="text" id="phoneMayor" name="phoneMayor" value="${escapeHtml(config.contact.phoneMayor)}">
</div>
<div>
<label for="phoneMenor">Seminario Menor</label>
<input type="text" id="phoneMenor" name="phoneMenor" value="${escapeHtml(config.contact.phoneMenor)}">
</div>
<div>
<label for="email">Correo electrónico (opcional)</label>
<input type="email" id="email" name="email" value="${escapeHtml(config.contact.email)}" placeholder="contacto@seminarioconciliar.org">
</div>
<div>
<label for="mapsUrl">Enlace de Google Maps</label>
<input type="text" id="mapsUrl" name="mapsUrl" value="${escapeHtml(config.contact.mapsUrl)}">
</div>
<div>
<label for="scheduleWeekday">Horario lunes a viernes</label>
<input type="text" id="scheduleWeekday" name="scheduleWeekday" value="${escapeHtml(config.contact.scheduleWeekday)}">
</div>
<div>
<label for="scheduleSaturday">Horario sábado</label>
<input type="text" id="scheduleSaturday" name="scheduleSaturday" value="${escapeHtml(config.contact.scheduleSaturday)}">
</div>
</div>
<button type="submit">Guardar información de contacto</button>
</form>
</div>

<div class="admin-card">
<div class="admin-card-encabezado">
<div>
<h2>Redes sociales</h2>
<p class="ayuda">Enlaces que se usan en el pie de página y en Contacto.</p>
</div>
${marcaTiempo(config, "redes")}
</div>
<form method="POST" action="/admin/config/redes">
<div class="grid-2">
<div>
<label for="facebook">Facebook</label>
<input type="text" id="facebook" name="facebook" value="${escapeHtml(config.social.facebook)}">
</div>
<div>
<label for="instagram">Instagram</label>
<input type="text" id="instagram" name="instagram" value="${escapeHtml(config.social.instagram)}">
</div>
<div>
<label for="youtube">YouTube</label>
<input type="text" id="youtube" name="youtube" value="${escapeHtml(config.social.youtube)}">
</div>
<div>
<label for="whatsapp">WhatsApp</label>
<input type="text" id="whatsapp" name="whatsapp" value="${escapeHtml(config.social.whatsapp)}">
</div>
</div>
<button type="submit">Guardar redes sociales</button>
</form>
</div>

<div class="admin-card">
<div class="admin-card-encabezado">
<div>
<h2>SEO y analítica</h2>
<p class="ayuda">Configura el sitemap, robots.txt y los códigos de seguimiento del sitio, sin tocar código.</p>
</div>
${marcaTiempo(config, "seo")}
</div>
<form method="POST" action="/admin/config/seo">
<label for="baseUrl">URL base del sitio (para sitemap.xml y robots.txt)</label>
<input type="text" id="baseUrl" name="baseUrl" value="${escapeHtml(config.seo.baseUrl)}" placeholder="https://tusitio.up.railway.app">
<div class="grid-2">
<div>
<label for="googleAnalyticsId">Google Analytics (Measurement ID)</label>
<input type="text" id="googleAnalyticsId" name="googleAnalyticsId" value="${escapeHtml(config.seo.googleAnalyticsId)}" placeholder="G-XXXXXXXXXX">
</div>
<div>
<label for="metaPixelId">Meta Pixel ID</label>
<input type="text" id="metaPixelId" name="metaPixelId" value="${escapeHtml(config.seo.metaPixelId)}" placeholder="123456789012345">
</div>
</div>
<label for="robotsTxt">Contenido de robots.txt</label>
<textarea id="robotsTxt" name="robotsTxt">${escapeHtml(config.seo.robotsTxt)}</textarea>
<button type="submit">Guardar SEO y analítica</button>
</form>
<p class="editor-aviso" style="margin-top:14px;">Disponibles en <a href="/sitemap.xml" target="_blank">/sitemap.xml</a> y <a href="/robots.txt" target="_blank">/robots.txt</a>.</p>
</div>

<div class="admin-card">
<h2>Respaldo y restauración</h2>
<p class="ayuda">Descarga una copia de la configuración actual o restaura los valores predeterminados del sitio. La contraseña de administrador y el historial de actividad no se pierden al restaurar.</p>
<div class="acciones-fila">
<a class="boton-enlace" href="/admin/backup">Descargar respaldo (JSON)</a>
<form method="POST" action="/admin/restaurar" onsubmit="return confirm('¿Restaurar los valores predeterminados? Esta acción no se puede deshacer.');">
<button type="submit" class="peligro">Restaurar valores predeterminados</button>
</form>
</div>
</div>

<div class="admin-card">
<h2>Cambiar contraseña de administrador</h2>
<p class="ayuda">Usa una contraseña segura. Deberás volver a iniciar sesión después de cambiarla.</p>
<form method="POST" action="/admin/password">
<label for="currentPassword">Contraseña actual</label>
<input type="password" id="currentPassword" name="currentPassword" required>
<label for="newPassword">Nueva contraseña</label>
<input type="password" id="newPassword" name="newPassword" required minlength="8">
<label for="confirmPassword">Confirmar nueva contraseña</label>
<input type="password" id="confirmPassword" name="confirmPassword" required minlength="8">
<button type="submit" class="secundario">Cambiar contraseña</button>
</form>
</div>

<div class="admin-card">
<h2>Actividad reciente</h2>
<p class="ayuda">Últimos cambios realizados desde este panel.</p>
${actividadHtml}
</div>

</div>
`);
}

function modoCodeMirror(archivo) {
  if (archivo.endsWith(".py")) return "python";
  if (archivo.endsWith(".css")) return "css";
  if (archivo.endsWith(".js")) return "javascript";
  return "null";
}

function editorPage(archivos, archivoActual, contenido, flash, vistaPreviaUrl, versiones) {
  const flashHtml = flash
    ? `<div class="aviso ${flash.type}">${escapeHtml(flash.message)}</div>`
    : "";
  const opciones = archivos
    .map(
      (nombre) =>
        `<option value="${escapeHtml(nombre)}" ${nombre === archivoActual ? "selected" : ""}>${escapeHtml(nombre)}</option>`
    )
    .join("");
  const versionesHtml = versiones.length
    ? `<ul class="versiones-lista">${versiones
        .map(
          (version) => `<li><span>${escapeHtml(formatearFecha(new Date(version.marcaMs).toISOString()))}</span>
<form method="POST" action="/admin/editor/restaurar" onsubmit="return confirm('¿Restaurar esta versión? Se sobrescribirá el contenido actual (se guardará como respaldo).');">
<input type="hidden" name="archivo" value="${escapeHtml(archivoActual)}">
<input type="hidden" name="version" value="${escapeHtml(version.id)}">
<button type="submit" class="secundario">Restaurar</button>
</form></li>`
        )
        .join("")}</ul>`
    : '<p class="vacio">Todavía no hay versiones anteriores guardadas de este archivo.</p>';

  return page("Editor de código | Seminario Conciliar de Yucatán", `
${encabezadoAdmin("editor")}
<div class="admin-wrap ancho">
${flashHtml}
<div class="admin-card">
<h2>Editor de código</h2>
<p class="ayuda">Edita directamente los archivos del sitio. Al guardar un archivo Python (.py) el sitio se reconstruye automáticamente. Antes de cada guardado se crea una copia de seguridad del archivo.</p>
<form method="GET" action="/admin/editor" class="editor-barra">
<div style="flex:1;min-width:260px;">
<label for="archivo-select">Archivo</label>
<select id="archivo-select" name="archivo" onchange="this.form.submit()">${opciones}</select>
</div>
<a class="boton-enlace" href="${escapeHtml(vistaPreviaUrl)}" target="_blank" style="margin-top:0;">Ver página</a>
</form>
<p class="editor-aviso">Editando: <strong>${escapeHtml(archivoActual)}</strong></p>
<form method="POST" action="/admin/editor/guardar" id="formulario-editor">
<input type="hidden" name="archivo" value="${escapeHtml(archivoActual)}">
<textarea class="editor-textarea" id="codigo-editor" name="contenido" spellcheck="false">${escapeHtml(contenido)}</textarea>
<button type="submit">Guardar cambios</button>
</form>
<h2 style="margin-top:30px;">Versiones anteriores</h2>
${versionesHtml}
</div>
</div>
<link rel="stylesheet" href="/vendor/codemirror/codemirror.css">
<link rel="stylesheet" href="/vendor/codemirror/theme/dracula.css">
<script src="/vendor/codemirror/codemirror.js"></script>
<script src="/vendor/codemirror/mode/python/python.js"></script>
<script src="/vendor/codemirror/mode/css/css.js"></script>
<script src="/vendor/codemirror/mode/javascript/javascript.js"></script>
<script>
var editorCodigo = CodeMirror.fromTextArea(document.getElementById("codigo-editor"), {
  mode: "${modoCodeMirror(archivoActual)}",
  theme: "dracula",
  lineNumbers: true,
  indentUnit: 4,
  tabSize: 4,
  viewportMargin: Infinity
});
editorCodigo.setSize("100%", "560px");
document.getElementById("formulario-editor").addEventListener("submit", function () {
  editorCodigo.save();
});
</script>
`);
}

function historialPage(history, flash) {
  const flashHtml = flash
    ? `<div class="aviso ${flash.type}">${escapeHtml(flash.message)}</div>`
    : "";
  const listaHtml = history.length
    ? `<ul class="historial-lista">${history
        .map(
          (entrada) => `<li>
<div class="detalle-entrada"><span class="etiqueta-cambio">${escapeHtml(entrada.label)}</span><span class="fecha">${escapeHtml(
            formatearFecha(entrada.at)
          )}</span></div>
<form method="POST" action="/admin/historial/deshacer" onsubmit="return confirm('¿Restaurar la configuración a como estaba antes de este cambio?');">
<input type="hidden" name="id" value="${escapeHtml(entrada.id)}">
<button type="submit" class="secundario">Deshacer</button>
</form>
</li>`
        )
        .join("")}</ul>`
    : '<p class="vacio">Todavía no hay cambios registrados en el historial.</p>';

  return page("Historial de cambios | Seminario Conciliar de Yucatán", `
${encabezadoAdmin("historial")}
<div class="admin-wrap">
${flashHtml}
<div class="admin-card">
<h2>Historial de cambios</h2>
<p class="ayuda">Guarda automáticamente el estado anterior de "Estado del sitio", "Banner", "Información de contacto" y "Redes sociales" cada vez que se guardan. Puedes deshacer cualquiera de los últimos cambios.</p>
${listaHtml}
</div>
</div>
`);
}

function imagenesPage(archivos, flash) {
  const flashHtml = flash
    ? `<div class="aviso ${flash.type}">${escapeHtml(flash.message)}</div>`
    : "";
  const tarjetasHtml = archivos
    .map(
      (imagen) => `<div class="imagen-tarjeta">
<div class="miniatura"><img src="${escapeHtml(imagen.url)}" alt="${escapeHtml(imagen.nombre)}" loading="lazy"></div>
<div class="info">
<div class="nombre">${escapeHtml(imagen.nombre)}</div>
<div class="detalle">${Math.round(imagen.tamano / 1024)} KB · ${escapeHtml(formatearFecha(imagen.modificado))}</div>
<form method="POST" action="/admin/imagenes/subir" enctype="multipart/form-data">
<input type="hidden" name="nombreDestino" value="${escapeHtml(imagen.nombre)}">
<input type="file" name="imagen" accept="image/*" required>
<button type="submit" class="secundario">Reemplazar</button>
</form>
<form method="POST" action="/admin/imagenes/eliminar" onsubmit="return confirm('¿Eliminar esta imagen del sitio? Esta acción no se puede deshacer.');">
<input type="hidden" name="nombre" value="${escapeHtml(imagen.nombre)}">
<button type="submit" class="peligro">Eliminar</button>
</form>
</div>
</div>`
    )
    .join("");

  return page("Gestor de imágenes | Seminario Conciliar de Yucatán", `
${encabezadoAdmin("imagenes")}
<div class="admin-wrap ancho">
${flashHtml}
<div class="admin-card">
<h2>Subir nueva imagen</h2>
<p class="ayuda">Formatos permitidos: JPG, PNG, WEBP, GIF y SVG. Tamaño máximo: 8 MB.</p>
<form method="POST" action="/admin/imagenes/subir" enctype="multipart/form-data">
<label for="imagen-nueva">Archivo de imagen</label>
<input type="file" id="imagen-nueva" name="imagen" accept="image/*" required>
<label for="nombre-destino">Nombre del archivo (opcional, usa el nombre original si se deja vacío)</label>
<input type="text" id="nombre-destino" name="nombreDestino" placeholder="por-ejemplo.jpg">
<button type="submit">Subir imagen</button>
</form>
</div>
<div class="admin-card">
<h2>Imágenes del sitio</h2>
<p class="ayuda">Puedes reemplazar una imagen existente (conserva el mismo nombre de archivo) o eliminarla.</p>
<div class="imagenes-grid">${tarjetasHtml}</div>
</div>
</div>
`);
}

function securityPage(ipLog, bannedIps, flash) {
  const flashHtml = flash
    ? `<div class="aviso ${flash.type}">${escapeHtml(flash.message)}</div>`
    : "";
  const baneadasHtml = bannedIps.length
    ? `<ul class="historial-lista">${bannedIps
        .map(
          (entrada) => `<li>
<div class="detalle-entrada"><span class="etiqueta-cambio">${escapeHtml(entrada.ip)}</span><span class="fecha">${escapeHtml(
            entrada.motivo
          )} · baneada el ${escapeHtml(formatearFecha(entrada.at))}</span></div>
<form method="POST" action="/admin/seguridad/desbanear">
<input type="hidden" name="ip" value="${escapeHtml(entrada.ip)}">
<button type="submit" class="secundario">Desbanear</button>
</form>
</li>`
        )
        .join("")}</ul>`
    : '<p class="vacio">No hay ninguna IP baneada actualmente.</p>';

  const registroHtml = ipLog.length
    ? `<ul class="historial-lista">${ipLog
        .map(
          (entrada) => `<li>
<div class="detalle-entrada"><span class="etiqueta-cambio">${escapeHtml(entrada.ip)}</span><span class="fecha">${
            entrada.exito ? "Acceso correcto" : "Intento fallido"
          } · ${escapeHtml(entrada.ruta || "")} · ${escapeHtml(formatearFecha(entrada.at))}</span></div>
<form method="POST" action="/admin/seguridad/banear" onsubmit="return confirm('¿Banear la IP ${escapeHtml(entrada.ip)}?');">
<input type="hidden" name="ip" value="${escapeHtml(entrada.ip)}">
<input type="hidden" name="motivo" value="Baneada desde el registro de accesos">
<button type="submit" class="peligro">Banear</button>
</form>
</li>`
        )
        .join("")}</ul>`
    : '<p class="vacio">Todavía no hay accesos registrados.</p>';

  return page("Seguridad | Seminario Conciliar de Yucatán", `
${encabezadoAdmin("seguridad")}
<div class="admin-wrap">
${flashHtml}
<div class="admin-card">
<h2>Banear una IP</h2>
<p class="ayuda">Una IP baneada no podrá ver el sitio público ni el panel de administración.</p>
<form method="POST" action="/admin/seguridad/banear">
<div class="grid-2">
<div>
<label for="ip">Dirección IP</label>
<input type="text" id="ip" name="ip" placeholder="203.0.113.5" required>
</div>
<div>
<label for="motivo">Motivo (opcional)</label>
<input type="text" id="motivo" name="motivo" placeholder="Actividad sospechosa">
</div>
</div>
<button type="submit" class="peligro">Banear IP</button>
</form>
</div>
<div class="admin-card">
<h2>IPs baneadas</h2>
${baneadasHtml}
</div>
<div class="admin-card">
<h2>Registro de accesos recientes</h2>
<p class="ayuda">Incluye intentos de inicio de sesión correctos y fallidos, con su dirección IP.</p>
${registroHtml}
</div>
</div>
`);
}

function maintenancePage(message) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sitio en mantenimiento | Seminario Conciliar de Yucatán</title>
<link rel="icon" href="/assets/img/favicon-64.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Montserrat:wght@400;500;600&display=swap" rel="stylesheet">
<style>
body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(120deg, #4a0f18, #6e1423);
  font-family: "Montserrat", sans-serif;
  color: #faf3e0;
  text-align: center;
  padding: 24px;
}
.caja {
  max-width: 480px;
}
img {
  width: 90px;
  margin-bottom: 24px;
}
h1 {
  font-family: "Playfair Display", serif;
  font-size: 1.8rem;
  margin: 0 0 16px;
  color: #fff;
}
p {
  font-size: 1rem;
  line-height: 1.6;
  color: #f2e6c9;
}
</style>
</head>
<body>
<div class="caja">
<img src="/assets/img/logo-seminario.png" alt="Seminario Conciliar de Yucatán">
<h1>Sitio en mantenimiento</h1>
<p>${message}</p>
</div>
</body>
</html>`;
}

module.exports = { loginPage, dashboardPage, editorPage, historialPage, imagenesPage, securityPage, maintenancePage };
