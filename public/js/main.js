document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var enlaces = document.querySelector(".nav-enlaces");

  if (toggle && enlaces) {
    toggle.addEventListener("click", function () {
      enlaces.classList.toggle("abierto");
      toggle.classList.toggle("activo");
    });

    enlaces.querySelectorAll("a").forEach(function (enlace) {
      enlace.addEventListener("click", function () {
        enlaces.classList.remove("abierto");
        toggle.classList.remove("activo");
      });
    });
  }

  var encabezado = document.querySelector(".encabezado");
  if (encabezado) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 20) {
        encabezado.style.boxShadow = "0 8px 24px rgba(74, 15, 24, 0.12)";
      } else {
        encabezado.style.boxShadow = "none";
      }
    });
  }

  var anio = document.querySelector("[data-anio]");
  if (anio) {
    anio.textContent = new Date().getFullYear();
  }

  fetch("/api/site-config")
    .then(function (res) {
      return res.ok ? res.json() : null;
    })
    .then(function (config) {
      if (!config) return;

      if (config.bannerEnabled && config.bannerMessage) {
        var banner = document.getElementById("banner-anuncio");
        var texto = document.getElementById("banner-anuncio-texto");
        if (banner && texto) {
          texto.textContent = config.bannerMessage;
          banner.hidden = false;
          var altura = banner.offsetHeight;
          document.documentElement.style.setProperty("--banner-offset", altura + "px");
        }
      }

      if (config.contact) {
        ["tel-mayor", "tel-menor", "tel-mayor-don", "tel-menor-don"].forEach(function (id) {
          var el = document.getElementById(id);
          if (!el) return;
          if (id.indexOf("mayor") !== -1) el.textContent = config.contact.phoneMayor;
          if (id.indexOf("menor") !== -1) el.textContent = config.contact.phoneMenor;
        });

        if (config.contact.email) {
          var filaCorreo = document.getElementById("fila-correo");
          var enlaceCorreo = document.getElementById("correo-contacto");
          if (filaCorreo && enlaceCorreo) {
            enlaceCorreo.textContent = config.contact.email;
            enlaceCorreo.setAttribute("href", "mailto:" + config.contact.email);
            filaCorreo.hidden = false;
          }
        }

        var horarioSemana = document.getElementById("horario-semana");
        if (horarioSemana && config.contact.scheduleWeekday) {
          horarioSemana.textContent = config.contact.scheduleWeekday;
        }
        var horarioSabado = document.getElementById("horario-sabado");
        if (horarioSabado && config.contact.scheduleSaturday) {
          horarioSabado.textContent = config.contact.scheduleSaturday;
        }
        var enlaceMaps = document.getElementById("enlace-maps");
        if (enlaceMaps && config.contact.mapsUrl) {
          enlaceMaps.setAttribute("href", config.contact.mapsUrl);
        }
      }

      if (config.social) {
        document.querySelectorAll("[data-social]").forEach(function (el) {
          var red = el.getAttribute("data-social");
          if (config.social[red]) {
            el.setAttribute("href", config.social[red]);
          }
        });
      }

      if (config.seo) {
        if (config.seo.googleAnalyticsId) {
          cargarGoogleAnalytics(config.seo.googleAnalyticsId);
        }
        if (config.seo.metaPixelId) {
          cargarMetaPixel(config.seo.metaPixelId);
        }
      }
    })
    .catch(function () {});
});

function cargarGoogleAnalytics(id) {
  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", id);
}

function cargarMetaPixel(id) {
  window.fbq = window.fbq || function () {
    (window.fbq.queue = window.fbq.queue || []).push(arguments);
  };
  var script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  window.fbq("init", id);
  window.fbq("track", "PageView");
}
