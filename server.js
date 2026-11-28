const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const path = require("path");
const crypto = require("crypto");
const fs = require("fs");
const multer = require("multer");
const { execFileSync } = require("child_process");
const { Jimp, JimpMime } = require("jimp");

const {
  readConfig,
  writeConfig,
  publicConfig,
  touchUpdatedAt,
  logActivity,
  contenidoEditable,
  agregarHistorial,
  restaurarDesdeHistorial,
  registrarIntentoFallido,
  registrarAccesoExitoso,
  bloqueoActivo,
  registrarIntentoIp,
  ipBaneada,
  banearIp,
  desbanearIp,
  DEFAULT_CONFIG,
} = require("./lib/config");
const {
  loginPage,
  dashboardPage,
  editorPage,
  historialPage,
  imagenesPage,
  securityPage,
  maintenancePage,
} = require("./lib/templates");

const ARCHIVOS_EDITABLES = [
  "pages_index.py",
  "pages_formacion.py",
  "pages_formacion_detalle.py",
  "pages_actividades.py",
  "pages_donativos.py",
  "pages_contacto.py",
  "pages_404.py",
  "build.py",
  "public/css/style.css",
  "public/js/main.js",
];

const MODULOS_PAGINAS = [
  "pages_index",
  "pages_formacion",
  "pages_formacion_detalle",
  "pages_actividades",
  "pages_donativos",
  "pages_contacto",
  "pages_404",
];

const VISTA_PREVIA = {
  "pages_index.py": "/",
  "pages_formacion.py": "/formacion.html",
  "pages_formacion_detalle.py": "/formacion.html",
  "pages_actividades.py": "/actividades.html",
  "pages_donativos.py": "/donativos.html",
  "pages_contacto.py": "/contacto.html",
  "pages_404.py": "/404.html",
  "build.py": "/",
  "public/css/style.css": "/",
  "public/js/main.js": "/",
};

const BACKUPS_DIR = path.join(__dirname, "data", "code_backups");
const MAX_VERSIONES_ARCHIVO = 8;
const IMG_DIR = path.join(__dirname, "public", "assets", "img");
const EXTENSIONES_IMAGEN = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"];

function rutaArchivoEditable(nombre) {
  if (!ARCHIVOS_EDITABLES.includes(nombre)) return null;
  return path.join(__dirname, nombre);
}

function carpetaBackup(archivo) {
  return path.join(BACKUPS_DIR, archivo.replace(/\//g, "__"));
}

function respaldarArchivo(archivo, contenidoAnterior) {
  const carpeta = carpetaBackup(archivo);
  fs.mkdirSync(carpeta, { recursive: true });
  fs.writeFileSync(path.join(carpeta, `${Date.now()}.bak`), contenidoAnterior, "utf8");
  const versiones = fs
    .readdirSync(carpeta)
    .filter((nombre) => nombre.endsWith(".bak"))
    .sort((a, b) => Number(a.replace(".bak", "")) - Number(b.replace(".bak", "")));
  if (versiones.length > MAX_VERSIONES_ARCHIVO) {
    versiones
      .slice(0, versiones.length - MAX_VERSIONES_ARCHIVO)
      .forEach((nombre) => fs.unlinkSync(path.join(carpeta, nombre)));
  }
}

function listarVersiones(archivo) {
  const carpeta = carpetaBackup(archivo);
  if (!fs.existsSync(carpeta)) return [];
  return fs
    .readdirSync(carpeta)
    .filter((nombre) => nombre.endsWith(".bak"))
    .sort((a, b) => Number(b.replace(".bak", "")) - Number(a.replace(".bak", "")))
    .map((nombre) => ({ id: nombre, marcaMs: Number(nombre.replace(".bak", "")) }));
}

function rutaVersion(archivo, id) {
  if (!/^[0-9]+\.bak$/.test(id || "")) return null;
  const ruta = path.join(carpetaBackup(archivo), id);
  if (!fs.existsSync(ruta)) return null;
  return ruta;
}

function guardarYReconstruir(archivo, contenidoNuevo) {
  const ruta = rutaArchivoEditable(archivo);
  const contenidoAnterior = fs.existsSync(ruta) ? fs.readFileSync(ruta, "utf8") : "";
  respaldarArchivo(archivo, contenidoAnterior);
  fs.writeFileSync(ruta, contenidoNuevo, "utf8");
  if (!archivo.endsWith(".py")) {
    return { ok: true, mensaje: `Se guardó ${archivo}.` };
  }
  try {
    execFileSync("python3", ["-c", `import ${MODULOS_PAGINAS.join(", ")}`], { cwd: __dirname, stdio: "pipe" });
    return { ok: true, mensaje: `Se guardó ${archivo}. El sitio se reconstruyó correctamente.` };
  } catch (error) {
    const detalle = error.stderr ? error.stderr.toString() : error.message;
    return { ok: false, mensaje: `Se guardó ${archivo}, pero hubo un error al reconstruir el sitio: ${detalle}` };
  }
}

function nombreSeguro(nombre) {
  return path.basename(nombre).replace(/[^a-zA-Z0-9._-]/g, "-");
}

const ANCHO_MAXIMO_IMAGEN = 1600;
const CALIDAD_JPEG = 80;

async function optimizarImagen(buffer, extension) {
  if (![".jpg", ".jpeg", ".png"].includes(extension)) {
    return { buffer, optimizado: false };
  }
  try {
    const imagen = await Jimp.read(buffer);
    if (imagen.bitmap.width > ANCHO_MAXIMO_IMAGEN) {
      imagen.resize({ w: ANCHO_MAXIMO_IMAGEN });
    }
    const mime = extension === ".png" ? JimpMime.png : JimpMime.jpeg;
    const opciones = mime === JimpMime.jpeg ? { quality: CALIDAD_JPEG } : undefined;
    const bufferFinal = await imagen.getBuffer(mime, opciones);
    return { buffer: bufferFinal, optimizado: true };
  } catch (error) {
    return { buffer, optimizado: false };
  }
}

const PAGINAS_SITEMAP = [
  "/",
  "/formacion.html",
  "/formacion/seminario-menor.html",
  "/formacion/catecumenal.html",
  "/formacion/discipular.html",
  "/formacion/configurativa.html",
  "/formacion/semfam.html",
  "/actividades.html",
  "/donativos.html",
  "/contacto.html",
];

const subidaImagen = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
});

const app = express();
const PORT = process.env.PORT || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex");

app.set("trust proxy", 1);

app.use((req, res, next) => {
  const config = readConfig();
  if (ipBaneada(config, req.ip)) {
    return res.status(403).send("Acceso denegado.");
  }
  next();
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
  session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 8 },
  })
);

function requireAdmin(req, res, next) {
  if (req.session && req.session.isAdmin) {
    return next();
  }
  return res.redirect("/admin/login");
}

function setFlash(req, type, message) {
  req.session.flash = { type, message };
}

app.get("/api/site-config", (req, res) => {
  const config = readConfig();
  res.json(publicConfig(config));
});

app.get("/admin/login", (req, res) => {
  if (req.session && req.session.isAdmin) {
    return res.redirect("/admin");
  }
  res.send(loginPage(null));
});

app.post("/admin/login", (req, res) => {
  const config = readConfig();
  const minutosBloqueo = bloqueoActivo(config);
  if (minutosBloqueo) {
    return res
      .status(423)
      .send(loginPage(`Acceso bloqueado temporalmente por varios intentos fallidos. Intenta de nuevo en ${minutosBloqueo} minuto(s).`));
  }
  const password = req.body.password || "";
  const valid = config.adminPasswordHash && bcrypt.compareSync(password, config.adminPasswordHash);
  if (!valid) {
    registrarIntentoFallido(config);
    registrarIntentoIp(config, req.ip, false, "/admin/login");
    const minutosNuevoBloqueo = bloqueoActivo(config);
    logActivity(config, minutosNuevoBloqueo ? "Se bloqueó el acceso por varios intentos fallidos." : "Intento de acceso fallido.");
    writeConfig(config);
    const mensaje = minutosNuevoBloqueo
      ? `Demasiados intentos fallidos. Acceso bloqueado por ${minutosNuevoBloqueo} minuto(s).`
      : "Contraseña incorrecta.";
    return res.status(401).send(loginPage(mensaje));
  }
  registrarAccesoExitoso(config);
  registrarIntentoIp(config, req.ip, true, "/admin/login");
  logActivity(config, "Inicio de sesión de administrador.");
  writeConfig(config);
  req.session.isAdmin = true;
  res.redirect("/admin");
});

app.get("/admin/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/admin/login");
  });
});

app.get("/admin", requireAdmin, (req, res) => {
  const config = readConfig();
  const flash = req.session.flash || null;
  req.session.flash = null;
  res.send(dashboardPage(config, flash));
});

app.post("/admin/config/mantenimiento", requireAdmin, (req, res) => {
  const config = readConfig();
  const antes = contenidoEditable(config);
  config.maintenanceMode = req.body.maintenanceMode === "on";
  config.maintenanceMessage = (req.body.maintenanceMessage || "").trim() || config.maintenanceMessage;
  agregarHistorial(config, antes, "Estado del sitio");
  touchUpdatedAt(config, "mantenimiento");
  logActivity(config, config.maintenanceMode ? "Se activó el modo mantenimiento." : "Se desactivó el modo mantenimiento.");
  writeConfig(config);
  setFlash(req, "ok", config.maintenanceMode ? "El sitio ahora está en mantenimiento." : "El sitio está en línea nuevamente.");
  res.redirect("/admin");
});

app.post("/admin/config/banner", requireAdmin, (req, res) => {
  const config = readConfig();
  const antes = contenidoEditable(config);
  config.bannerEnabled = req.body.bannerEnabled === "on";
  config.bannerMessage = (req.body.bannerMessage || "").trim();
  agregarHistorial(config, antes, "Banner de anuncio");
  touchUpdatedAt(config, "banner");
  logActivity(config, "Se actualizó el banner de anuncio.");
  writeConfig(config);
  setFlash(req, "ok", "Banner actualizado correctamente.");
  res.redirect("/admin");
});

app.post("/admin/config/contacto", requireAdmin, (req, res) => {
  const config = readConfig();
  const antes = contenidoEditable(config);
  config.contact.phoneMayor = (req.body.phoneMayor || "").trim() || config.contact.phoneMayor;
  config.contact.phoneMenor = (req.body.phoneMenor || "").trim() || config.contact.phoneMenor;
  config.contact.email = (req.body.email || "").trim();
  config.contact.scheduleWeekday = (req.body.scheduleWeekday || "").trim() || config.contact.scheduleWeekday;
  config.contact.scheduleSaturday = (req.body.scheduleSaturday || "").trim() || config.contact.scheduleSaturday;
  config.contact.mapsUrl = (req.body.mapsUrl || "").trim() || config.contact.mapsUrl;
  agregarHistorial(config, antes, "Información de contacto");
  touchUpdatedAt(config, "contacto");
  logActivity(config, "Se actualizó la información de contacto.");
  writeConfig(config);
  setFlash(req, "ok", "Información de contacto actualizada.");
  res.redirect("/admin");
});

app.post("/admin/config/redes", requireAdmin, (req, res) => {
  const config = readConfig();
  const antes = contenidoEditable(config);
  config.social.facebook = (req.body.facebook || "#").trim();
  config.social.instagram = (req.body.instagram || "#").trim();
  config.social.youtube = (req.body.youtube || "#").trim();
  config.social.whatsapp = (req.body.whatsapp || "#").trim();
  agregarHistorial(config, antes, "Redes sociales");
  touchUpdatedAt(config, "redes");
  logActivity(config, "Se actualizaron las redes sociales.");
  writeConfig(config);
  setFlash(req, "ok", "Redes sociales actualizadas.");
  res.redirect("/admin");
});

app.post("/admin/config/seo", requireAdmin, (req, res) => {
  const config = readConfig();
  if (!config.seo) config.seo = { ...DEFAULT_CONFIG.seo };
  config.seo.baseUrl = (req.body.baseUrl || "").trim().replace(/\/+$/, "");
  config.seo.robotsTxt = (req.body.robotsTxt || "").trim() || DEFAULT_CONFIG.seo.robotsTxt;
  config.seo.googleAnalyticsId = (req.body.googleAnalyticsId || "").trim();
  config.seo.metaPixelId = (req.body.metaPixelId || "").trim();
  touchUpdatedAt(config, "seo");
  logActivity(config, "Se actualizó la configuración de SEO y analítica.");
  writeConfig(config);
  setFlash(req, "ok", "Configuración de SEO y analítica actualizada.");
  res.redirect("/admin");
});

app.get("/sitemap.xml", (req, res) => {
  const config = readConfig();
  const baseUrl = (config.seo && config.seo.baseUrl) || `${req.protocol}://${req.get("host")}`;
  const urls = PAGINAS_SITEMAP.map((ruta) => `<url><loc>${baseUrl}${ruta}</loc></url>`).join("");
  res.setHeader("Content-Type", "application/xml");
  res.send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
});

app.get("/robots.txt", (req, res) => {
  const config = readConfig();
  const baseUrl = (config.seo && config.seo.baseUrl) || `${req.protocol}://${req.get("host")}`;
  const robotsTxt = (config.seo && config.seo.robotsTxt) || DEFAULT_CONFIG.seo.robotsTxt;
  res.setHeader("Content-Type", "text/plain");
  res.send(`${robotsTxt}\nSitemap: ${baseUrl}/sitemap.xml\n`);
});

app.get("/admin/seguridad", requireAdmin, (req, res) => {
  const config = readConfig();
  const flash = req.session.flash || null;
  req.session.flash = null;
  res.send(securityPage((config.security && config.security.ipLog) || [], (config.security && config.security.bannedIps) || [], flash));
});

app.post("/admin/seguridad/banear", requireAdmin, (req, res) => {
  const ip = (req.body.ip || "").trim();
  const motivo = (req.body.motivo || "").trim();
  if (!ip) {
    setFlash(req, "error", "Ingresa una IP válida.");
    return res.redirect("/admin/seguridad");
  }
  if (ip === req.ip) {
    setFlash(req, "error", "No puedes banear tu propia IP actual.");
    return res.redirect("/admin/seguridad");
  }
  const config = readConfig();
  const agregada = banearIp(config, ip, motivo);
  logActivity(config, agregada ? `Se baneó la IP ${ip}.` : `La IP ${ip} ya estaba baneada.`);
  writeConfig(config);
  setFlash(req, "ok", agregada ? `IP ${ip} baneada.` : "Esa IP ya estaba en la lista de baneados.");
  res.redirect("/admin/seguridad");
});

app.post("/admin/seguridad/desbanear", requireAdmin, (req, res) => {
  const ip = (req.body.ip || "").trim();
  const config = readConfig();
  const eliminada = desbanearIp(config, ip);
  logActivity(config, eliminada ? `Se desbaneó la IP ${ip}.` : `No se encontró la IP ${ip} en la lista de baneados.`);
  writeConfig(config);
  setFlash(req, eliminada ? "ok" : "error", eliminada ? `IP ${ip} desbaneada.` : "Esa IP ya no estaba baneada.");
  res.redirect("/admin/seguridad");
});

app.get("/admin/backup", requireAdmin, (req, res) => {
  const config = readConfig();
  const safeConfig = { ...config, adminPasswordHash: undefined };
  res.setHeader("Content-Disposition", "attachment; filename=seminario-config-respaldo.json");
  res.setHeader("Content-Type", "application/json");
  res.send(JSON.stringify(safeConfig, null, 2));
});

app.post("/admin/restaurar", requireAdmin, (req, res) => {
  const config = readConfig();
  const restaurado = {
    ...DEFAULT_CONFIG,
    adminPasswordHash: config.adminPasswordHash,
    activityLog: config.activityLog || [],
    history: config.history || [],
    loginSecurity: config.loginSecurity,
  };
  logActivity(restaurado, "Se restauraron los valores predeterminados del sitio.");
  writeConfig(restaurado);
  setFlash(req, "ok", "Se restauraron los valores predeterminados. La contraseña de administrador no cambió.");
  res.redirect("/admin");
});

app.get("/admin/historial", requireAdmin, (req, res) => {
  const config = readConfig();
  const flash = req.session.flash || null;
  req.session.flash = null;
  res.send(historialPage(config.history || [], flash));
});

app.post("/admin/historial/deshacer", requireAdmin, (req, res) => {
  const config = readConfig();
  const antes = contenidoEditable(config);
  const exito = restaurarDesdeHistorial(config, req.body.id);
  if (!exito) {
    setFlash(req, "error", "Esa versión del historial ya no está disponible.");
    return res.redirect("/admin/historial");
  }
  agregarHistorial(config, antes, "Antes de deshacer un cambio");
  logActivity(config, "Se deshizo un cambio desde el historial.");
  writeConfig(config);
  setFlash(req, "ok", "Se restauró la configuración anterior.");
  res.redirect("/admin/historial");
});

app.get("/admin/editor", requireAdmin, (req, res) => {
  const archivo = ARCHIVOS_EDITABLES.includes(req.query.archivo) ? req.query.archivo : ARCHIVOS_EDITABLES[0];
  const ruta = rutaArchivoEditable(archivo);
  const contenido = fs.readFileSync(ruta, "utf8");
  const flash = req.session.flash || null;
  req.session.flash = null;
  res.send(editorPage(ARCHIVOS_EDITABLES, archivo, contenido, flash, VISTA_PREVIA[archivo] || "/", listarVersiones(archivo)));
});

app.post("/admin/editor/guardar", requireAdmin, (req, res) => {
  const archivo = req.body.archivo;
  const ruta = rutaArchivoEditable(archivo);
  if (!ruta) {
    setFlash(req, "error", "Archivo no válido.");
    return res.redirect("/admin/editor");
  }
  const resultado = guardarYReconstruir(archivo, req.body.contenido || "");
  const config = readConfig();
  logActivity(
    config,
    resultado.ok ? `Se editó el archivo ${archivo} desde el editor de código.` : `Error al reconstruir el sitio tras editar ${archivo}.`
  );
  writeConfig(config);
  setFlash(req, resultado.ok ? "ok" : "error", resultado.mensaje);
  res.redirect(`/admin/editor?archivo=${encodeURIComponent(archivo)}`);
});

app.post("/admin/editor/restaurar", requireAdmin, (req, res) => {
  const archivo = req.body.archivo;
  const ruta = rutaArchivoEditable(archivo);
  if (!ruta) {
    setFlash(req, "error", "Archivo no válido.");
    return res.redirect("/admin/editor");
  }
  const rutaVersionArchivo = rutaVersion(archivo, req.body.version);
  if (!rutaVersionArchivo) {
    setFlash(req, "error", "Esa versión ya no está disponible.");
    return res.redirect(`/admin/editor?archivo=${encodeURIComponent(archivo)}`);
  }
  const contenidoVersion = fs.readFileSync(rutaVersionArchivo, "utf8");
  const resultado = guardarYReconstruir(archivo, contenidoVersion);
  const config = readConfig();
  logActivity(
    config,
    resultado.ok ? `Se restauró una versión anterior de ${archivo}.` : `Error al restaurar una versión anterior de ${archivo}.`
  );
  writeConfig(config);
  setFlash(req, resultado.ok ? "ok" : "error", resultado.mensaje);
  res.redirect(`/admin/editor?archivo=${encodeURIComponent(archivo)}`);
});

app.get("/admin/imagenes", requireAdmin, (req, res) => {
  const archivos = fs
    .readdirSync(IMG_DIR)
    .filter((nombre) => EXTENSIONES_IMAGEN.includes(path.extname(nombre).toLowerCase()))
    .map((nombre) => {
      const stats = fs.statSync(path.join(IMG_DIR, nombre));
      return { nombre, tamano: stats.size, modificado: stats.mtime.toISOString(), url: `/assets/img/${nombre}` };
    })
    .sort((a, b) => a.nombre.localeCompare(b.nombre));
  const flash = req.session.flash || null;
  req.session.flash = null;
  res.send(imagenesPage(archivos, flash));
});

app.post("/admin/imagenes/subir", requireAdmin, (req, res) => {
  subidaImagen.single("imagen")(req, res, async (err) => {
    if (err) {
      setFlash(req, "error", "No se pudo subir la imagen. Verifica el tamaño (máximo 8 MB).");
      return res.redirect("/admin/imagenes");
    }
    if (!req.file) {
      setFlash(req, "error", "Selecciona una imagen para subir.");
      return res.redirect("/admin/imagenes");
    }
    const extensionOriginal = path.extname(req.file.originalname).toLowerCase();
    const destinoSolicitado = (req.body.nombreDestino || "").trim();
    let nombreFinal = nombreSeguro(destinoSolicitado || req.file.originalname);
    if (!path.extname(nombreFinal)) {
      nombreFinal += extensionOriginal;
    }
    const extensionFinal = path.extname(nombreFinal).toLowerCase();
    if (!EXTENSIONES_IMAGEN.includes(extensionFinal)) {
      setFlash(req, "error", "Formato de imagen no permitido. Usa JPG, PNG, WEBP, GIF o SVG.");
      return res.redirect("/admin/imagenes");
    }
    const resultado = await optimizarImagen(req.file.buffer, extensionFinal);
    fs.writeFileSync(path.join(IMG_DIR, nombreFinal), resultado.buffer);
    const config = readConfig();
    logActivity(config, `Se subió/reemplazó la imagen ${nombreFinal}.`);
    writeConfig(config);
    const mensaje = resultado.optimizado
      ? `Imagen ${nombreFinal} subida y optimizada (${Math.round(req.file.buffer.length / 1024)} KB → ${Math.round(
          resultado.buffer.length / 1024
        )} KB).`
      : `Imagen ${nombreFinal} guardada correctamente.`;
    setFlash(req, "ok", mensaje);
    res.redirect("/admin/imagenes");
  });
});

app.post("/admin/imagenes/eliminar", requireAdmin, (req, res) => {
  const nombre = nombreSeguro(req.body.nombre || "");
  const ruta = path.join(IMG_DIR, nombre);
  if (!nombre || !fs.existsSync(ruta)) {
    setFlash(req, "error", "Esa imagen ya no existe.");
    return res.redirect("/admin/imagenes");
  }
  fs.unlinkSync(ruta);
  const config = readConfig();
  logActivity(config, `Se eliminó la imagen ${nombre}.`);
  writeConfig(config);
  setFlash(req, "ok", `Imagen ${nombre} eliminada.`);
  res.redirect("/admin/imagenes");
});

app.post("/admin/password", requireAdmin, (req, res) => {
  const config = readConfig();
  const { currentPassword, newPassword, confirmPassword } = req.body;
  const validCurrent = config.adminPasswordHash && bcrypt.compareSync(currentPassword || "", config.adminPasswordHash);
  if (!validCurrent) {
    setFlash(req, "error", "La contraseña actual no es correcta.");
    return res.redirect("/admin");
  }
  if (!newPassword || newPassword.length < 8) {
    setFlash(req, "error", "La nueva contraseña debe tener al menos 8 caracteres.");
    return res.redirect("/admin");
  }
  if (newPassword !== confirmPassword) {
    setFlash(req, "error", "Las contraseñas nuevas no coinciden.");
    return res.redirect("/admin");
  }
  config.adminPasswordHash = bcrypt.hashSync(newPassword, 10);
  logActivity(config, "Se cambió la contraseña de administrador.");
  writeConfig(config);
  req.session.destroy(() => {});
  res.redirect("/admin/login");
});

app.use((req, res, next) => {
  if (req.path.startsWith("/admin") || req.path.startsWith("/api/")) {
    return next();
  }
  const config = readConfig();
  if (config.maintenanceMode && !(req.session && req.session.isAdmin)) {
    const isAsset = req.path.startsWith("/assets") || req.path.startsWith("/css") || req.path.startsWith("/js");
    if (!isAsset) {
      return res.status(503).send(maintenancePage(config.maintenanceMessage));
    }
  }
  next();
});

app.use(express.static(path.join(__dirname, "public"), { extensions: ["html"] }));

app.get("/formacion/:etapa", (req, res, next) => {
  res.sendFile(path.join(__dirname, "public", "formacion", `${req.params.etapa}.html`), (err) => {
    if (err) next();
  });
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "404.html"));
});

app.listen(PORT, () => {
  console.log(`Seminario Conciliar de Yucatán escuchando en el puerto ${PORT}`);
});
