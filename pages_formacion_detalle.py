from build import head, header, footer, icon, write

PREFIX = "../"

etapas = [
    {
        "slug": "semfam",
        "nombre": "SEM-FAM",
        "subtitulo": "Seminaristas en Familia",
        "imagen": "monaguillos-grupo.jpg",
        "imagen_alt": "Jóvenes del Semfam junto a sacerdotes",
        "intro": "Acompañamos a los jóvenes de secundaria que comienzan a descubrir las primeras inquietudes de una posible vocación sacerdotal. En esta etapa buscamos que la familia sea parte fundamental de su discernimiento, por lo que procuramos fortalecer los vínculos y la confianza entre los jóvenes, sus familias y nuestro Seminario.",
        "puntos": [
            "Acompañamiento a jóvenes de secundaria en sus primeras inquietudes vocacionales.",
            "La familia como parte fundamental del discernimiento.",
            "Encuentros que fortalecen los vínculos entre jóvenes, familias y Seminario.",
            "Primer acercamiento a la vida de oración y a la posibilidad del sacerdocio.",
        ],
        "anios": None,
        "anterior": None,
        "siguiente": ("Seminario Menor", "seminario-menor.html"),
    },
    {
        "slug": "seminario-menor",
        "nombre": "Seminario Menor",
        "subtitulo": "San Felipe de Jesús",
        "imagen": "sacerdote-actividad-exterior.jpg",
        "imagen_alt": "Actividad del Seminario Menor al exterior",
        "intro": "Recibimos a adolescentes de preparatoria que manifiestan inquietudes vocacionales y desean profundizar en ellas. Les ofrecemos un ambiente de convivencia, estudio, oración y crecimiento personal que les permita clarificar su llamado, madurar humana y cristianamente, y fortalecer su compromiso con Cristo, la Iglesia y el mundo.",
        "puntos": [
            "Adolescentes de preparatoria que profundizan sus inquietudes vocacionales.",
            "Ambiente de convivencia, estudio, oración y crecimiento personal.",
            "Maduración humana y cristiana del seminarista.",
            "Fortalecimiento del compromiso con Cristo, la Iglesia y el mundo.",
        ],
        "anios": None,
        "anterior": ("SEM-FAM", "semfam.html"),
        "siguiente": ("Catecumenal", "catecumenal.html"),
    },
    {
        "slug": "catecumenal",
        "nombre": "Catecumenal",
        "subtitulo": "Introductorio",
        "imagen": "entrega-reconocimiento.jpg",
        "imagen_alt": "Entrega de reconocimiento en etapa catecumenal",
        "intro": "En esta etapa profundizamos en el discernimiento vocacional y en la formación espiritual, tomando como centro el ministerio de Cristo y de su Iglesia. Introducimos a los seminaristas en la experiencia pastoral y en la vida comunitaria, al mismo tiempo que les ofrecemos una visión general del camino de formación sacerdotal que están por recorrer.",
        "puntos": [
            "Profundización en el discernimiento vocacional y la formación espiritual.",
            "El ministerio de Cristo y de su Iglesia como centro de la etapa.",
            "Introducción a la experiencia pastoral y a la vida comunitaria.",
            "Visión general del camino de formación sacerdotal por recorrer.",
        ],
        "anios": None,
        "anterior": ("Seminario Menor", "seminario-menor.html"),
        "siguiente": ("Discipular", "discipular.html"),
    },
    {
        "slug": "discipular",
        "nombre": "Discipular",
        "subtitulo": "Aprender a vivir como hermanos",
        "imagen": "obispo-sacerdote-caminando.jpg",
        "imagen_alt": "Obispo y sacerdote caminando como signo de discipulado",
        "intro": "Durante esta etapa buscamos que nuestros seminaristas fortalezcan sus relaciones fraternas mediante la apertura, la confianza y el acompañamiento mutuo. Promovemos una convivencia basada en la caridad y la transparencia, donde aprender a escuchar, compartir y crecer junto a los demás sea parte esencial de su encuentro con Cristo. A lo largo de los tres años de esta etapa, trabajamos para construir una comunidad donde la caridad, la transparencia y la confianza sean parte de nuestra vida cotidiana.",
        "puntos": [
            "Fortalecimiento de las relaciones fraternas mediante la apertura y la confianza.",
            "Convivencia basada en la caridad y la transparencia.",
            "Aprender a escuchar, compartir y crecer junto a los demás.",
            "Un camino de tres años dentro del Seminario Mayor.",
        ],
        "anios": [
            ("Primero de Discipular", "Promovemos la ayuda mutua, la escucha y el compartir vocacional, creando un ambiente donde cada seminarista encuentre apoyo y acompañamiento en sus hermanos."),
            ("Segundo de Discipular", "Fortalecemos nuestros vínculos de fraternidad y confianza mediante la escucha humilde y la corrección asertiva, aprendiendo a reconocer y acompañar a los demás."),
            ("Tercero de Discipular", "Buscamos perseverar en la coherencia y el servicio, impulsando el liderazgo, la cercanía y la responsabilidad dentro de nuestra comunidad."),
        ],
        "anterior": ("Catecumenal", "catecumenal.html"),
        "siguiente": ("Configurativa", "configurativa.html"),
    },
    {
        "slug": "configurativa",
        "nombre": "Configurativa",
        "subtitulo": "Teología",
        "imagen": "procesion-templo.jpg",
        "imagen_alt": "Procesión previa a la ordenación sacerdotal",
        "intro": "En la última etapa de formación, acompañamos a nuestros seminaristas en un proceso más profundo de configuración con Jesucristo, Buen Pastor. A través de la contemplación de su vida, sus enseñanzas y sus relaciones con los demás, buscamos fortalecer los vínculos de amistad, la entrega y la disposición para vivir el ministerio sacerdotal siguiendo su ejemplo.",
        "puntos": [
            "Configuración profunda con Jesucristo, Buen Pastor.",
            "Contemplación de la vida, enseñanzas y relaciones de Jesús.",
            "Fortalecimiento de los vínculos de amistad y entrega.",
            "Disposición para vivir el ministerio sacerdotal siguiendo su ejemplo.",
        ],
        "anios": [
            ("Primero de Configurativa", "Fomentamos la vivencia de las virtudes teologales mediante la apertura fraterna y la disponibilidad para seguir a Jesús, Buen Pastor."),
            ("Segundo de Configurativa", "Profundizamos en los consejos evangélicos, contemplando el estilo de vida de Jesús y procurando desarrollar una actitud empática y cercana entre nosotros."),
            ("Tercero y cuarto de Configurativa", "Los objetivos específicos de estos cursos se encuentran pendientes de publicación oficial."),
        ],
        "anterior": ("Discipular", "discipular.html"),
        "siguiente": None,
    },
]

for e in etapas:
    puntos_html = ""
    for p in e["puntos"]:
        puntos_html += f'<li><span class="marca-check">{icon("check")}</span><span>{p}</span></li>\n'

    anios_html = ""
    if e["anios"]:
        tarjetas_anio = ""
        for titulo, texto in e["anios"]:
            tarjetas_anio += f"""<div class="tarjeta-objetivo"><h4>{titulo}</h4><p>{texto}</p></div>
"""
        anios_html = f"""<section class="seccion seccion-crema">
<div class="contenedor">
<span class="etiqueta-seccion">Cursos de la etapa</span>
<h2>Un recorrido año por año</h2>
<div class="rejilla-objetivos">
{tarjetas_anio}</div>
</div>
</section>
"""

    nav_html = '<div class="navegacion-etapas">\n'
    if e["anterior"]:
        nav_html += f'<a href="{e["anterior"][1]}">{icon("flecha-i")} {e["anterior"][0]}</a>\n'
    else:
        nav_html += f'<a href="../formacion.html">{icon("flecha-i")} Todas las etapas</a>\n'
    if e["siguiente"]:
        nav_html += f'<a href="{e["siguiente"][1]}">{e["siguiente"][0]} {icon("flecha-d")}</a>\n'
    else:
        nav_html += f'<a href="../contacto.html">Contáctanos {icon("flecha-d")}</a>\n'
    nav_html += "</div>"

    contenido = head(
        f"{e['nombre']} | Formación | Seminario Conciliar de Yucatán",
        f"{e['subtitulo']}: conoce en qué consiste la etapa {e['nombre']} del itinerario formativo del Seminario Conciliar de Yucatán.",
        PREFIX,
    ) + header("formacion", PREFIX) + f"""
<main class="principal">

<section class="encabezado-pagina">
<div class="hero-fondo"><img src="../assets/img/{e['imagen']}" alt="{e['imagen_alt']}"></div>
<div class="contenedor">
<p class="migas"><a href="../index.html">Inicio</a> / <a href="../formacion.html">Formación</a> / {e['nombre']}</p>
<h1>{e['nombre']}</h1>
<p>{e['subtitulo']}</p>
</div>
</section>

<section class="seccion">
<div class="contenedor">
<div class="detalle-etapa">
<div>
<span class="etiqueta-seccion">Sobre esta etapa</span>
<h2>{e['nombre']}</h2>
<p class="capitular">{e['intro']}</p>
<ul class="lista-check">
{puntos_html}</ul>
</div>
<div class="rejilla-imagen">
<img src="../assets/img/{e['imagen']}" alt="{e['imagen_alt']}">
</div>
</div>
</div>
</section>

{anios_html}
<section style="padding:60px 0 100px;">
<div class="contenedor">
{nav_html}
</div>
</section>

</main>
""" + footer(PREFIX)

    write(f"formacion/{e['slug']}.html", contenido)
