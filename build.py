import os

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "public")

ICONS = {
    "cruz": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v18M7 8h10"/></svg>',
    "libro": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5c3 0 6 1 8 3 2-2 5-3 8-3v14c-3 0-6 1-8 3-2-2-5-3-8-3z"/></svg>',
    "caliz": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12M8 4c0 5 1 8 4 8s4-3 4-8M12 12v6M8 20h8"/></svg>',
    "calendario": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
    "manos": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.5-9-9c-1.3-2.7.5-6 3.5-6 1.8 0 3 1 4.5 3 1.5-2 2.7-3 4.5-3 3 0 4.8 3.3 3.5 6-2 4.5-9 9-9 9z"/></svg>',
    "correo": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
    "usuarios": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3.3 2.5-6 5.5-6s5.5 2.7 5.5 6M16 9a2.7 2.7 0 1 0 0-5.4M19.5 20c0-2.5-1.6-4.6-3.9-5.5"/></svg>',
    "escudo": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/></svg>',
    "compromiso": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 12 3 3 6-7"/><circle cx="12" cy="12" r="9"/></svg>',
    "telefono": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2C9.5 21 3 14.5 3 6a2 2 0 0 1 2-2z"/></svg>',
    "reloj": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    "pin": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.3 7-11.5A7 7 0 0 0 5 9.5C5 14.7 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    "check": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L19 7"/></svg>',
    "flecha-d": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    "flecha-i": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    "banco": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10 12 4l9 6M5 10v9M9 10v9M15 10v9M19 10v9M3 21h18"/></svg>',
    "regalo": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M3 9h18M12 9v12M12 9C9 9 7 7.5 7 5.5A2.5 2.5 0 0 1 12 5c0-1.9 2-3 4-2.5 2 .5 2.5 3.2 1 4.8-1 1.1-2.6 1.7-5 1.7Z"/></svg>',
    "corazon": '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.2-4.6-9.8-9.3C.5 8.3 2.3 5 5.6 5c1.9 0 3.4 1 4.9 2.8C12 6 13.5 5 15.4 5c3.3 0 5.1 3.3 3.4 6.7C19.2 16.4 12 21 12 21z"/></svg>',
    "facebook": '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V5h-3c-2.2 0-4 1.8-4 4v2H8v4h2v6h4v-6h3l1-4h-4v-2c0-.6.4-1 1-1z"/></svg>',
    "instagram": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1"/></svg>',
    "youtube": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="3"/><path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor" stroke="none"/></svg>',
    "whatsapp": '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.7.8-.8.9-.1.2-.3.2-.5.1-.2-.1-1.1-.4-2-1.3-.7-.7-1.2-1.5-1.4-1.8-.1-.2 0-.4.1-.5.1-.1.2-.3.4-.4.1-.1.2-.3.2-.4.1-.2 0-.3 0-.4-.1-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9 0 1.1.8 2.2.9 2.4.1.2 1.6 2.5 4 3.5.6.2 1 .4 1.3.5.6.2 1.1.1 1.5.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.4-.3z"/></svg>',
}


def icon(name):
    return ICONS[name]


def head(title, description, path_prefix=""):
    return f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title}</title>
<meta name="description" content="{description}">
<link rel="icon" href="{path_prefix}assets/img/favicon-64.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&amp;family=Montserrat:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="{path_prefix}css/style.css">
</head>
<body>
<div class="banner-anuncio" id="banner-anuncio" hidden>
<div class="contenedor">
<span id="banner-anuncio-texto"></span>
</div>
</div>
"""


LOGO_SVG = """<svg class="marca-logo" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
<circle cx="32" cy="32" r="31" fill="#6e1423"/>
<circle cx="32" cy="32" r="31" fill="none" stroke="#c9a227" stroke-width="2"/>
<path d="M32 12v26M22 22h20" stroke="#faf3e0" stroke-width="4.4" stroke-linecap="round"/>
<path d="M22 44c4-6 16-6 20 0" stroke="#c9a227" stroke-width="3" stroke-linecap="round" fill="none"/>
</svg>"""


def header(active, path_prefix=""):
    links = [
        ("Inicio", "index.html", "inicio"),
        ("Formación", "formacion.html", "formacion"),
        ("Actividades", "actividades.html", "actividades"),
        ("Contacto", "contacto.html", "contacto"),
    ]
    items = ""
    for label, href, key in links:
        cls = ' class="activo"' if key == active else ""
        items += f'<a href="{path_prefix}{href}"{cls}>{label}</a>\n'
    return f"""<header class="encabezado">
<div class="barra-nav">
<a href="{path_prefix}index.html" class="marca">
<img class="marca-logo" src="{path_prefix}assets/img/logo-seminario.png" alt="Escudo del Seminario de Yucatán">
<div class="marca-texto">
<strong>Seminario Conciliar</strong>
<span>de Yucatán</span>
</div>
</a>
<nav class="nav-principal">
<div class="nav-enlaces">
{items}</div>
<a href="{path_prefix}donativos.html" class="boton boton-dorado">{icon('corazon')} Donar</a>
<button class="nav-toggle" aria-label="Abrir menú">
<span></span><span></span><span></span>
</button>
</nav>
</div>
</header>
"""


def footer(path_prefix=""):
    return f"""<footer class="pie-pagina">
<div class="contenedor">
<div class="pie-grid">
<div>
<div class="pie-marca">
<img class="marca-logo" src="{path_prefix}assets/img/logo-seminario.png" alt="Escudo del Seminario de Yucatán">
<div>
<strong>Seminario Conciliar</strong>
<span>de Yucatán</span>
</div>
</div>
<p class="descripcion">Formando sacerdotes configurados con Jesucristo Buen Pastor desde 1751, al servicio de la Iglesia y la sociedad de Yucatán.</p>
<div class="pie-redes">
<a href="#" data-social="facebook" aria-label="Facebook">{icon('facebook')}</a>
<a href="#" data-social="instagram" aria-label="Instagram">{icon('instagram')}</a>
<a href="#" data-social="youtube" aria-label="YouTube">{icon('youtube')}</a>
<a href="#" data-social="whatsapp" aria-label="WhatsApp">{icon('whatsapp')}</a>
</div>
</div>
<div class="pie-columna">
<h5>Navegación</h5>
<ul>
<li><a href="{path_prefix}formacion.html">Formación</a></li>
<li><a href="{path_prefix}actividades.html">Actividades</a></li>
<li><a href="{path_prefix}actividades.html#seminarios">Seminarios</a></li>
<li><a href="{path_prefix}contacto.html">Contacto</a></li>
</ul>
</div>
<div class="pie-columna">
<h5>Formación</h5>
<ul>
<li><a href="{path_prefix}formacion/semfam.html">SEM-FAM</a></li>
<li><a href="{path_prefix}formacion/seminario-menor.html">Seminario Menor</a></li>
<li><a href="{path_prefix}formacion/catecumenal.html">Catecumenal</a></li>
<li><a href="{path_prefix}formacion/discipular.html">Discipular</a></li>
<li><a href="{path_prefix}formacion/configurativa.html">Configurativa</a></li>
</ul>
</div>
<div class="pie-columna">
<h5>Contacto</h5>
<ul>
<li><a href="{path_prefix}contacto.html">Direcciones y mapa</a></li>
<li><a href="{path_prefix}contacto.html#telefonos">Teléfonos</a></li>
<li><a href="{path_prefix}contacto.html#horarios">Horarios</a></li>
<li><a href="{path_prefix}donativos.html">Donativos</a></li>
</ul>
</div>
</div>
<div class="pie-inferior">
<span>&copy; <span data-anio>2026</span> Seminario Conciliar de Yucatán. Todos los derechos reservados.</span>
<span>Sitio desarrollado por el equipo de Diseño Web, Prepa Yucatán</span>
</div>
</div>
</footer>
<script src="{path_prefix}js/main.js"></script>
</body>
</html>
"""


def write(path, content):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        f.write(content)
    print("escrito:", path)
