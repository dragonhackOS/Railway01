from build import head, header, footer, icon, write

TITLE = "Actividades | Seminario Conciliar de Yucatán"
DESC = "Súper Kermés, Vocafest y actividades del Seminario Conciliar de Yucatán al interior y al exterior, así como sus seminarios Mayor y Menor."

contenido = head(TITLE, DESC) + header("actividades") + """
<main class="principal">

<section class="encabezado-pagina">
<div class="hero-fondo"><img src="assets/img/feria-multitud.jpg" alt="Multitud reunida en la Súper Kermés del Seminario"></div>
<div class="contenedor">
<p class="migas"><a href="index.html">Inicio</a> / Actividades</p>
<h1>Actividades del Seminario</h1>
<p>A través de nuestras actividades buscamos fortalecer nuestra comunidad, compartir la alegría de nuestra vocación y acercarnos a las familias y parroquias de la Arquidiócesis de Yucatán.</p>
</div>
</section>

<section class="seccion">
<div class="contenedor">

<div class="bloque-actividad">
<div>
<span class="etiqueta-seccion">Súper Kermés</span>
<h2>Una tradición que nos une desde 1994</h2>
<p>Desde 1994 celebramos nuestra tradicional Súper Kermés del Seminario Menor, una fiesta familiar que tiene lugar en las instalaciones del Seminario Menor San Felipe de Jesús y que es organizada por el Seminario Conciliar de Yucatán. Con esta celebración buscamos recaudar fondos para apoyar la formación de los jóvenes que se preparan para la vida sacerdotal, y abrimos nuestras puertas para compartir un espacio de convivencia con las familias y la sociedad yucateca.</p>
<p>Ofrecemos una gran variedad de actividades para todas las edades: comida típica regional, antojitos mexicanos, juegos mecánicos, inflables, espectáculos artísticos, música en vivo, concursos y torneos deportivos infantiles y juveniles. Para nosotros, esta celebración es una muestra de solidaridad y colaboración, donde cada persona que participa contribuye a la formación de nuestros futuros sacerdotes.</p>
<a href="donativos.html" class="boton boton-fantasma">Apoya esta actividad """ + icon("flecha-d") + """</a>
</div>
<div class="galeria-doble">
<img src="assets/img/feria-cabrito.jpg" alt="Puesto de fauna y producción en la Súper Kermés">
<img src="assets/img/feria-multitud.jpg" alt="Multitud y puestos durante la Súper Kermés">
</div>
</div>

<div class="bloque-actividad invertido">
<div>
<span class="etiqueta-seccion">Vocafest</span>
<h2>Una fiesta para descubrir las vocaciones</h2>
<p>En nuestro Seminario Mayor organizamos el Vocafest, una fiesta de las vocaciones en la que invitamos a niños, jóvenes y familias a acercarse a nuestra comunidad y conocer las distintas formas de vivir y servir a Dios dentro de la Iglesia católica. A través de música en vivo, rallys juveniles, torneos deportivos, exposiciones vocacionales y una verbena con puestos de comida, creamos un ambiente de convivencia y encuentro.</p>
<p>Durante esta celebración, los asistentes tienen la oportunidad de acercarse a sacerdotes, seminaristas y religiosas, escuchar sus experiencias y descubrir las diferentes vocaciones que existen dentro de la Iglesia. Además de promover el discernimiento vocacional, el Vocafest nos permite reunir fondos mediante donativos y la venta de alimentos, contribuyendo al sostenimiento y la formación de nuestros seminaristas.</p>
<a href="formacion.html" class="boton boton-fantasma">Conoce la ruta de formación """ + icon("flecha-d") + """</a>
</div>
<div class="galeria-doble">
<img src="assets/img/feria-equipo-stand.jpg" alt="Equipo de jóvenes durante el Vocafest">
<img src="assets/img/obispo-feria-grupo.jpg" alt="Obispo conviviendo con jóvenes en el Vocafest">
</div>
</div>

</div>
</section>

<section class="seccion seccion-crema">
<div class="contenedor">
<span class="etiqueta-seccion">Actividades al interior</span>
<h2>Nuestra vida dentro del Seminario</h2>
<p>A lo largo del año realizamos diferentes actividades que fortalecen nuestra identidad, nuestra espiritualidad y la convivencia entre quienes formamos parte de esta comunidad.</p>
<div class="rejilla-tres">
<div class="tarjeta-foto">
<img src="assets/img/monaguillos-grupo.jpg" alt="Seminaristas sirviendo en el altar">
<div class="tarjeta-foto-info"><h4>Informe del rector</h4><p>Celebramos la misa de invocación del Espíritu Santo y el informe anual del rector sobre la vida del Seminario.</p></div>
</div>
<div class="tarjeta-foto">
<img src="assets/img/procesion-templo.jpg" alt="Celebración comunitaria dentro del templo">
<div class="tarjeta-foto-info"><h4>Círculos vocacionales</h4><p>Espacios de encuentro y acompañamiento entre quienes disciernen su vocación sacerdotal.</p></div>
</div>
<div class="tarjeta-foto">
<img src="assets/img/entrega-reconocimiento.jpg" alt="Entrega de reconocimiento a un seminarista">
<div class="tarjeta-foto-info"><h4>Acción de gracias</h4><p>El aniversario de las Oblatas y la misa de acción de gracias por la Súper Kermés renuevan nuestro compromiso comunitario.</p></div>
</div>
</div>
</div>
</section>

<section class="seccion">
<div class="contenedor">
<span class="etiqueta-seccion">Actividades al exterior</span>
<h2>Nuestra misión más allá del Seminario</h2>
<p>También participamos en actividades que nos permiten salir al encuentro de las comunidades y compartir nuestra fe con la sociedad: la fiesta patronal de Nuestra Señora del Rosario, los Jueves Sacerdotales, la vaquería en su honor, la Semana de la Cultura Vocacional, el concurso de villancicos y las misiones de Semana Santa.</p>
<div class="rejilla-tres">
<div class="tarjeta-foto">
<img src="assets/img/obispo-saludo-kermes.jpg" alt="Obispo conviviendo con la comunidad en actividad exterior">
<div class="tarjeta-foto-info"><h4>Jueves Sacerdotales</h4><p>Encuentros que fortalecen los lazos entre el Seminario y el presbiterio de la Arquidiócesis.</p></div>
</div>
<div class="tarjeta-foto">
<img src="assets/img/feria-equipo-stand.jpg" alt="Jóvenes representando al Seminario en actividad deportiva">
<div class="tarjeta-foto-info"><h4>Semana de la Cultura Vocacional</h4><p>Actividades que acercan a las parroquias a la vida y misión de nuestros seminaristas.</p></div>
</div>
<div class="tarjeta-foto">
<img src="assets/img/sacerdote-actividad-exterior.jpg" alt="Sacerdote en actividad pastoral al exterior">
<div class="tarjeta-foto-info"><h4>Misiones de Semana Santa</h4><p>Seminaristas y sacerdotes llevan la misión del Seminario a distintas comunidades de Yucatán.</p></div>
</div>
</div>
</div>
</section>

<section class="seccion seccion-crema">
<div class="contenedor">
<span class="etiqueta-seccion">Nuestra presencia en las parroquias</span>
<h2>Cómo llegamos a cada comunidad</h2>
<p>Nuestra misión no se queda dentro de las instalaciones del Seminario. Buscamos estar presentes en las distintas parroquias y comunidades de la Arquidiócesis, compartiendo nuestra experiencia vocacional y fortaleciendo los lazos con la Iglesia local.</p>
<div class="rejilla-objetivos">
<div class="tarjeta-objetivo"><h4>Hermanos sacerdotes</h4><p>Son un vínculo fundamental para mantener nuestra presencia en las parroquias y acercar el trabajo del Seminario a las comunidades.</p></div>
<div class="tarjeta-objetivo"><h4>Seminaristas</h4><p>Mediante su presencia y servicio, comparten su experiencia de formación y participan en la vida de las comunidades.</p></div>
<div class="tarjeta-objetivo"><h4>Pastoral Vocacional</h4><p>Impulsa retiros, encuentros y actividades que ayudan a los jóvenes a conocer y discernir su posible vocación.</p></div>
<div class="tarjeta-objetivo"><h4>Medios de comunicación</h4><p>Utilizamos la radio, la prensa y la televisión para compartir nuestras actividades y dar a conocer nuestra misión.</p></div>
</div>
</div>
</section>

<section class="seccion seccion-vino" id="seminarios">
<div class="contenedor">
<span class="etiqueta-seccion">Seminarios</span>
<h2>Seminario Mayor y Seminario Menor</h2>
<div class="bloque-seminario">
<div class="tarjeta-seminario">
<img src="assets/img/obispo-cruz-entrada.jpg" alt="Entrada del Seminario Mayor con el Obispo y seminaristas">
<div class="tarjeta-seminario-texto">
<h3>Seminario Mayor &mdash; Itzimná</h3>
<p>En nuestro Seminario Mayor, buscamos que cada seminarista viva un encuentro profundo y auténtico con Cristo y con sus hermanos, mediante la vida fraterna, el estudio teológico, la oración y las experiencias pastorales que atraviesan las etapas Discipular y Configurativa.</p>
</div>
</div>
<div class="tarjeta-seminario">
<img src="assets/img/sacerdote-actividad-exterior.jpg" alt="Actividad del Seminario Menor San Felipe de Jesús">
<div class="tarjeta-seminario-texto">
<h3>Seminario Menor &mdash; San Felipe de Jesús</h3>
<p>Aquí nuestros jóvenes de preparatoria viven una etapa de descubrimiento y crecimiento vocacional, compartiendo experiencias de estudio, deporte, oración y fraternidad en las etapas SEM-FAM y Seminario Menor.</p>
</div>
</div>
</div>
</div>
</section>

<section class="cta-final">
<div class="contenedor">
<h2>Vive de cerca la vida del Seminario</h2>
<p>Síguenos en nuestras redes sociales y entérate de nuestras próximas actividades.</p>
<div class="cta-botones">
<a href="contacto.html#redes" class="boton boton-dorado">Redes sociales """ + icon("flecha-d") + """</a>
</div>
</div>
</section>

</main>
""" + footer()

write("actividades.html", contenido)
