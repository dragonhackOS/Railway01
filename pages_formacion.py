from build import head, header, footer, icon, write

TITLE = "Formación | Seminario Conciliar de Yucatán"
DESC = "Conoce la ruta de formación del Seminario Conciliar de Yucatán: Semfam, Seminario Menor, Catecumenal, Discipular y Configurativa."

etapas = [
    ("01", "SEM-FAM", "Acompañamos a los jóvenes de secundaria que comienzan a descubrir las primeras inquietudes de una posible vocación sacerdotal, junto a sus familias.", "formacion/semfam.html"),
    ("02", "Seminario Menor", "Recibimos a adolescentes de preparatoria con inquietudes vocacionales, en un ambiente de convivencia, estudio, oración y crecimiento personal.", "formacion/seminario-menor.html"),
    ("03", "Catecumenal", "Profundizamos en el discernimiento vocacional y la formación espiritual, introduciendo a los seminaristas en la experiencia pastoral y comunitaria.", "formacion/catecumenal.html"),
    ("04", "Discipular", "Fortalecemos las relaciones fraternas mediante la apertura, la confianza y el acompañamiento mutuo, a lo largo de tres años de convivencia.", "formacion/discipular.html"),
    ("05", "Configurativa", "Acompañamos un proceso más profundo de configuración con Jesucristo, Buen Pastor, rumbo al ministerio sacerdotal.", "formacion/configurativa.html"),
]

tarjetas = ""
for num, nombre, desc, href in etapas:
    tarjetas += f"""<div class="tarjeta-etapa">
<span class="numero">{num}</span>
<h4>{nombre}</h4>
<p>{desc}</p>
<a class="enlace-etapa" href="{href}">Conocer etapa {icon('flecha-d')}</a>
</div>
"""

contenido = head(TITLE, DESC) + header("formacion") + """
<main class="principal">

<section class="encabezado-pagina">
<div class="hero-fondo"><img src="assets/img/obispo-sacerdote-caminando.jpg" alt="Obispo y sacerdote caminando en el Seminario"></div>
<div class="contenedor">
<p class="migas"><a href="index.html">Inicio</a> / Formación</p>
<h1>Ruta de Formación</h1>
<p>Un itinerario que acompaña a cada joven, desde sus primeros pasos en la vida de fe hasta su configuración plena con Jesucristo Buen Pastor.</p>
</div>
</section>

<section class="seccion">
<div class="contenedor">
<span class="etiqueta-seccion">Etapas formativas</span>
<h2>Cinco etapas, un mismo llamado</h2>
<div class="ruta-formacion">
""" + tarjetas + """</div>
</div>
</section>

<section class="seccion seccion-vino">
<div class="contenedor">
<span class="etiqueta-seccion">El apostolado</span>
<h2>Llevar nuestra formación a la vida</h2>
<p>La formación sacerdotal no se limita a las aulas o a los espacios de oración. También requiere acercarnos a las personas, conocer sus realidades y aprender a servir a nuestra Iglesia. Por eso promovemos experiencias de apostolado que permiten a los seminaristas poner en práctica lo aprendido y desarrollar su compromiso pastoral.</p>
<div class="bloque-seminario">
<div class="tarjeta-seminario">
<img src="assets/img/obispo-sacerdote-caminando.jpg" alt="Seminarista mayor en actividad pastoral">
<div class="tarjeta-seminario-texto">
<h3>Seminario Mayor</h3>
<p>Nuestros seminaristas mayores se incorporan progresivamente a la vida pastoral de la Iglesia, participando en las actividades y necesidades de distintas comunidades.</p>
</div>
</div>
<div class="tarjeta-seminario">
<img src="assets/img/monaguillos-grupo.jpg" alt="Seminaristas del Seminario Menor en apostolado">
<div class="tarjeta-seminario-texto">
<h3>Seminario Menor</h3>
<p>Nuestros seminaristas de San Felipe de Jesús también participan en actividades de apostolado, acercándose al servicio y a la vida de la Iglesia desde su propia etapa de formación.</p>
</div>
</div>
</div>
</div>
</section>

<section class="seccion">
<div class="contenedor">
<span class="etiqueta-seccion">Una formación integral</span>
<h2>Cuatro dimensiones para la vida sacerdotal</h2>
<p>Creemos que prepararse para el sacerdocio significa crecer en todas las dimensiones de la persona, en un mismo proceso integral, gradual y personalizado.</p>
<div class="rejilla-objetivos">
<div class="tarjeta-objetivo"><h4>Humana</h4><p>Formar personas maduras, responsables, capaces de relacionarse y vivir en comunidad.</p></div>
<div class="tarjeta-objetivo"><h4>Espiritual</h4><p>Cultivar una relación profunda con Dios mediante la oración, la fe y el encuentro con Jesucristo.</p></div>
<div class="tarjeta-objetivo"><h4>Intelectual</h4><p>Promover el estudio y la reflexión para comprender nuestra fe y prepararnos para el ministerio.</p></div>
<div class="tarjeta-objetivo"><h4>Pastoral</h4><p>Desarrollar la capacidad de servir, acompañar y acercarnos a las realidades de la Iglesia y la sociedad.</p></div>
</div>
</div>
</section>

<section class="seccion seccion-crema">
<div class="contenedor">
<span class="etiqueta-seccion">Galería del seminario</span>
<h2>Vida comunitaria en cada etapa</h2>
<div class="galeria">
<figure><img src="assets/img/monaguillos-grupo.jpg" alt="Seminaristas y sacerdotes en el altar"><figcaption>Seminario Menor</figcaption></figure>
<figure><img src="assets/img/entrega-reconocimiento.jpg" alt="Entrega de reconocimiento a seminarista"><figcaption>Catecumenal</figcaption></figure>
<figure><img src="assets/img/procesion-templo.jpg" alt="Procesión dentro del templo"><figcaption>Discipular</figcaption></figure>
<figure><img src="assets/img/sacerdote-actividad-exterior.jpg" alt="Sacerdote en actividad al exterior"><figcaption>Configurativa</figcaption></figure>
</div>
</div>
</section>

<section class="cta-final">
<div class="contenedor">
<h2>¿Sientes el llamado a formar parte de esta ruta?</h2>
<p>Contáctanos para conocer más sobre el proceso de ingreso y acompañamiento vocacional.</p>
<div class="cta-botones">
<a href="contacto.html" class="boton boton-dorado">Contáctanos """ + icon("flecha-d") + """</a>
</div>
</div>
</section>

</main>
""" + footer()

write("formacion.html", contenido)
