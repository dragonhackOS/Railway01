const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const CONFIG_PATH = path.join(__dirname, "..", "data", "config.json");
const MAX_LOG_ENTRIES = 20;
const MAX_HISTORY_ENTRIES = 10;
const MAX_IP_LOG_ENTRIES = 40;
const INTENTOS_MAXIMOS = 5;
const BLOQUEO_MINUTOS = 15;

const DEFAULT_CONFIG = {
  maintenanceMode: false,
  maintenanceMessage: "Estamos realizando mejoras en el sitio. Vuelve a visitarnos en unos momentos.",
  bannerEnabled: false,
  bannerMessage: "",
  contact: {
    phoneMayor: "+52 999 927 0777",
    phoneMenor: "+52 999 943 6025",
    email: "",
    scheduleWeekday: "08:00 – 13:00 y 17:00 – 19:00",
    scheduleSaturday: "08:00 – 13:00",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Seminario+Conciliar+de+Yucat%C3%A1n+Itzimn%C3%A1+M%C3%A9rida",
  },
  social: {
    facebook: "#",
    instagram: "#",
    youtube: "#",
    whatsapp: "#",
  },
  adminPasswordHash: "",
  meta: {
    updatedAt: {},
  },
  activityLog: [],
  history: [],
  loginSecurity: {
    intentosFallidos: 0,
    bloqueadoHasta: null,
    accesoActual: null,
    accesoAnterior: null,
  },
  security: {
    ipLog: [],
    bannedIps: [],
  },
  seo: {
    baseUrl: "",
    robotsTxt: "User-agent: *\nAllow: /\n",
    googleAnalyticsId: "",
    metaPixelId: "",
  },
};

function deepMerge(base, override) {
  const result = { ...base };
  Object.keys(override || {}).forEach((key) => {
    if (
      override[key] &&
      typeof override[key] === "object" &&
      !Array.isArray(override[key]) &&
      base[key] &&
      typeof base[key] === "object"
    ) {
      result[key] = deepMerge(base[key], override[key]);
    } else {
      result[key] = override[key];
    }
  });
  return result;
}

function readConfig() {
  try {
    const raw = fs.readFileSync(CONFIG_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return deepMerge(DEFAULT_CONFIG, parsed);
  } catch (err) {
    return { ...DEFAULT_CONFIG };
  }
}

function writeConfig(config) {
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), "utf8");
}

function touchUpdatedAt(config, section) {
  if (!config.meta) config.meta = { updatedAt: {} };
  if (!config.meta.updatedAt) config.meta.updatedAt = {};
  config.meta.updatedAt[section] = new Date().toISOString();
}

function logActivity(config, message) {
  if (!Array.isArray(config.activityLog)) config.activityLog = [];
  config.activityLog.unshift({ message, at: new Date().toISOString() });
  config.activityLog = config.activityLog.slice(0, MAX_LOG_ENTRIES);
}

function contenidoEditable(config) {
  return JSON.parse(
    JSON.stringify({
      maintenanceMode: config.maintenanceMode,
      maintenanceMessage: config.maintenanceMessage,
      bannerEnabled: config.bannerEnabled,
      bannerMessage: config.bannerMessage,
      contact: config.contact,
      social: config.social,
    })
  );
}

function agregarHistorial(config, snapshotAnterior, etiqueta) {
  if (!Array.isArray(config.history)) config.history = [];
  config.history.unshift({
    id: crypto.randomUUID(),
    at: new Date().toISOString(),
    label: etiqueta,
    snapshot: snapshotAnterior,
  });
  config.history = config.history.slice(0, MAX_HISTORY_ENTRIES);
}

function restaurarDesdeHistorial(config, id) {
  const entrada = (config.history || []).find((item) => item.id === id);
  if (!entrada) return false;
  config.maintenanceMode = entrada.snapshot.maintenanceMode;
  config.maintenanceMessage = entrada.snapshot.maintenanceMessage;
  config.bannerEnabled = entrada.snapshot.bannerEnabled;
  config.bannerMessage = entrada.snapshot.bannerMessage;
  config.contact = entrada.snapshot.contact;
  config.social = entrada.snapshot.social;
  return true;
}

function registrarIntentoFallido(config) {
  if (!config.loginSecurity) {
    config.loginSecurity = { ...DEFAULT_CONFIG.loginSecurity };
  }
  config.loginSecurity.intentosFallidos = (config.loginSecurity.intentosFallidos || 0) + 1;
  if (config.loginSecurity.intentosFallidos >= INTENTOS_MAXIMOS) {
    config.loginSecurity.bloqueadoHasta = new Date(Date.now() + BLOQUEO_MINUTOS * 60 * 1000).toISOString();
    config.loginSecurity.intentosFallidos = 0;
  }
}

function registrarAccesoExitoso(config) {
  if (!config.loginSecurity) {
    config.loginSecurity = { ...DEFAULT_CONFIG.loginSecurity };
  }
  config.loginSecurity.accesoAnterior = config.loginSecurity.accesoActual;
  config.loginSecurity.accesoActual = new Date().toISOString();
  config.loginSecurity.intentosFallidos = 0;
  config.loginSecurity.bloqueadoHasta = null;
}

function bloqueoActivo(config) {
  const hasta = config.loginSecurity && config.loginSecurity.bloqueadoHasta;
  if (!hasta) return null;
  const restante = new Date(hasta).getTime() - Date.now();
  if (restante <= 0) return null;
  return Math.ceil(restante / 60000);
}

function registrarIntentoIp(config, ip, exito, ruta) {
  if (!config.security) config.security = { ipLog: [], bannedIps: [] };
  if (!Array.isArray(config.security.ipLog)) config.security.ipLog = [];
  config.security.ipLog.unshift({ ip, exito, ruta, at: new Date().toISOString() });
  config.security.ipLog = config.security.ipLog.slice(0, MAX_IP_LOG_ENTRIES);
}

function ipBaneada(config, ip) {
  const lista = (config.security && config.security.bannedIps) || [];
  return lista.some((entrada) => entrada.ip === ip);
}

function banearIp(config, ip, motivo) {
  if (!config.security) config.security = { ipLog: [], bannedIps: [] };
  if (!Array.isArray(config.security.bannedIps)) config.security.bannedIps = [];
  if (ipBaneada(config, ip)) return false;
  config.security.bannedIps.unshift({ ip, motivo: motivo || "Sin motivo especificado", at: new Date().toISOString() });
  return true;
}

function desbanearIp(config, ip) {
  if (!config.security || !Array.isArray(config.security.bannedIps)) return false;
  const antes = config.security.bannedIps.length;
  config.security.bannedIps = config.security.bannedIps.filter((entrada) => entrada.ip !== ip);
  return config.security.bannedIps.length < antes;
}

function publicConfig(config) {
  return {
    bannerEnabled: config.bannerEnabled,
    bannerMessage: config.bannerMessage,
    contact: config.contact,
    social: config.social,
    seo: {
      googleAnalyticsId: config.seo ? config.seo.googleAnalyticsId : "",
      metaPixelId: config.seo ? config.seo.metaPixelId : "",
    },
  };
}

module.exports = {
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
  CONFIG_PATH,
};
