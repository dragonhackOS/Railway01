from build import head, header, footer, icon, write

TITLE = "Seminario Conciliar de Yucatán | Formación sacerdotal en Mérida"
DESC = "Sitio oficial del Seminario Conciliar de Yucatán: historia, misión, etapas de formación, actividades, contacto y donativos."

contenido = head(TITLE, DESC) + header("inicio") + """
<main class="principal">

<section class="hero">
<div class="hero-fondo"><img src="assets/img/templo-fachada-comunidad.jpg" alt="Fachada del templo del Seminario Conciliar de Yucatán con la comunidad reunida"></div>
<div class="hero-overlay"></div>
<div class="hero-contenido">
<h1>Formamos sacerdotes configurados con <em>Jesucristo Buen Pastor</em></h1>
<div class="hero-linea"></div>
<p class="hero-cita">&ldquo;No he venido a ser servido, sino a servir y a dar mi vida para la felicidad de muchos&rdquo;<span>Mc 10, 45</span></p>
<a href="#que-es" class="boton boton-dorado">Conoce más """ + icon("flecha-d") + """</a>
</div>
<div class="hero-onda">
<svg viewBox="0 0 1440 90" preserveAspectRatio="none"><path d="M0 40 C 320 100 1120 -10 1440 40 L1440 90 L0 90 Z" fill="#faf3e0"/></svg>
</div>
</section>

<div class="contenedor">
<nav class="accesos-rapidos" aria-label="Accesos rápidos">
<a class="acceso-item" href="#que-es"><span class="acceso-icono">""" + icon("libro") + """</span><span>Nuestra misión</span></a>
<a class="acceso-item" href="formacion.html"><span class="acceso-icono">""" + icon("caliz") + """</span><span>Proceso de formación</span></a>
<a class="acceso-item" href="actividades.html"><span class="acceso-icono">""" + icon("calendario") + """</span><span>Actividades</span></a>
<a class="acceso-item" href="donativos.html"><span class="acceso-icono">""" + icon("manos") + """</span><span>Donativos</span></a>
<a class="acceso-item" href="contacto.html"><span class="acceso-icono">""" + icon("correo") + """</span><span>Contáctanos</span></a>
</nav>
</div>

<section class="seccion" id="que-es">
<div class="contenedor">
<div class="rejilla-dos">
<div>
<span class="etiqueta-seccion">¿Qué es el Seminario?</span>
<h2>Una casa de formación al servicio del Pueblo de Dios</h2>
<p class="capitular">Formamos sacerdotes configurados con Jesucristo, Buen Pastor. Acompañamos a cada joven en un camino integral, gradual y personalizado de discernimiento, para que su vocación madure y se convierta en una entrega generosa al servicio de la Iglesia y del pueblo de Dios.</p>
<p>Somos el Seminario Conciliar de Yucatán, con nuestro Seminario Mayor en Itzimná y nuestro Seminario Menor San Felipe de Jesús, que recorren juntos un itinerario en cinco etapas: Familiar (SEM-FAM), Menor, Catecumenal, Discipular y Configurativa.</p>
<a href="#historia" class="boton boton-fantasma">Conoce nuestra historia """ + icon("flecha-d") + """</a>
</div>
<div class="rejilla-imagen">
<img src="assets/img/procesion-templo.jpg" alt="Procesión de la comunidad del seminario dentro del templo">
</div>
</div>
</div>
</section>

<section class="seccion seccion-crema" id="historia">
<div class="contenedor">
<span class="etiqueta-seccion">Historia</span>
<h2>Más de tres siglos formando pastores para la Iglesia de la península</h2>
<p>Nuestra institución está profundamente ligada a la historia religiosa y educativa de la península. A lo largo de nuestra trayectoria hemos permanecido fieles a nuestra misión: formar sacerdotes para la Iglesia. Lo hemos hecho a pesar de las dificultades económicas, los cambios de sede y los conflictos políticos, sostenidos siempre por el esfuerzo constante de mantener viva la formación sacerdotal.</p>
<div class="linea-tiempo">
<div class="evento-tiempo">
<span>1711</span>
<h4>Nuestras raíces</h4>
<p>Todo comenzó cuando el sacerdote Gaspar Güemes fundó el Seminario de San Pedro, confiado a los jesuitas, para preparar a quienes deseaban seguir la vida sacerdotal. La pérdida de recursos debilitó aquella primera obra y nos hizo ver que hacía falta una casa más estable.</p>
</div>
<div class="evento-tiempo">
<span>24 de marzo de 1751</span>
<h4>Nace el Seminario Conciliar de San Ildefonso</h4>
<p>El rey Fernando VI autorizó nuestro establecimiento por decreto. El obispo fray Francisco de Buenaventura Martínez de Tejeda impulsó la fundación y redactó nuestros estatutos. Los primeros seis colegiales fueron recibidos en el Colegio de San Pedro; después nos establecimos junto a la Catedral de San Ildefonso, en el centro histórico de Mérida.</p>
</div>
<div class="evento-tiempo">
<span>Siglo XVIII</span>
<h4>Una casa de formación y de cultura</h4>
<p>Nos consolidamos como espacio de formación religiosa y de preparación de futuros sacerdotes. Nuestra influencia llegó más allá de lo religioso: por nuestras aulas pasaron figuras como Lorenzo de Zavala y Andrés Quintana Roo. En 1767, la Corona española ordenó la expulsión de los jesuitas.</p>
</div>
<div class="evento-tiempo">
<span>1861 &ndash; 1868</span>
<h4>Años de conflicto y pérdida de nuestra sede</h4>
<p>En 1861 el Congreso del Estado ordenó ocupar nuestro edificio para establecer un Colegio Civil. Lo recuperamos temporalmente durante el Segundo Imperio (1863&ndash;1867), pero en 1868 lo perdimos de manera definitiva y tuvimos que reorganizar nuestras actividades y buscar otros espacios.</p>
</div>
<div class="evento-tiempo">
<span>1876</span>
<h4>Volvemos a empezar</h4>
<p>Aunque habíamos perdido nuestra casa histórica, la formación sacerdotal no se detuvo. En 1876 fuimos restablecidos y comenzamos a funcionar en diferentes locales. Aquellos años fueron decisivos para conservar nuestra continuidad.</p>
</div>
<div class="evento-tiempo">
<span>1906 &ndash; 1915</span>
<h4>La Quinta San Pedro</h4>
<p>En 1906 el Seminario Menor ocupaba la Quinta San Pedro y, para 1908, el seminario principal también contaba allí con un nuevo edificio. El 1 de octubre de 1915, durante el gobierno del general Salvador Alvarado, la quinta fue confiscada.</p>
</div>
<div class="evento-tiempo">
<span>1926 &ndash; 1938</span>
<h4>Una sede propia en Itzimná</h4>
<p>Ocupamos diferentes locales y atravesamos una interrupción entre 1926 y 1929. En 1938, por fin, volvimos a tener una sede propia en la colonia Itzimná, al norte de Mérida, que nos devolvió la estabilidad tras décadas de dificultades. Hoy seguimos allí, en la calle 18 número 80, colonia Itzimná, Mérida, Yucatán.</p>
</div>
<div class="evento-tiempo">
<span>2004 &ndash; Actualidad</span>
<h4>El Seminario Menor San Felipe de Jesús</h4>
<p>Bajo el arzobispado de monseñor Emilio Carlos Berlie Belaunzarán se impulsó la capilla del Seminario Menor, concebida como espacio para las celebraciones y la vida espiritual. Hoy seguimos ofreciendo formación y acompañamiento vocacional a decenas de jóvenes cada año, como parte de la estructura de formación de la Arquidiócesis de Yucatán.</p>
</div>
</div>
</div>
</section>

<section class="seccion seccion-vino" id="mision-vision">
<div class="contenedor">
<span class="etiqueta-seccion">Misión y visión</span>
<div class="rejilla-dos">
<div>
<h2>Misión</h2>
<p>Entendemos la formación sacerdotal como un camino de crecimiento, discernimiento y maduración vocacional. Acompañamos a cada joven de manera integral, gradual y personalizada, desde sus primeros acercamientos a la vocación hasta su preparación para configurarse con Jesucristo, Buen Pastor.</p>
</div>
<div>
<h2>Visión</h2>
<p>Ser una casa de formación que fortalezca la dimensión humana, espiritual, intelectual y pastoral de quienes se preparan para el sacerdocio, en comunión con la Arquidiócesis de Yucatán y cercana a las familias y comunidades de la península.</p>
</div>
</div>
<span class="etiqueta-seccion" style="margin-top:60px;">Nuestra identidad</span>
<div class="rejilla-identidad">
<div class="tarjeta-identidad"><span class="icono">""" + icon("cruz") + """</span><h4>Fe</h4></div>
<div class="tarjeta-identidad"><span class="icono">""" + icon("usuarios") + """</span><h4>Espiritualidad</h4></div>
<div class="tarjeta-identidad"><span class="icono">""" + icon("escudo") + """</span><h4>Tradición</h4></div>
<div class="tarjeta-identidad"><span class="icono">""" + icon("compromiso") + """</span><h4>Compromiso</h4></div>
</div>
<p class="cita-grande">Más de tres siglos formando pastores para la Iglesia de la península, sosteniendo siempre viva la formación sacerdotal.</p>
</div>
</section>

<section class="seccion" id="objetivos">
<div class="contenedor">
<span class="etiqueta-seccion">Objetivos</span>
<h2>Una formación integral para la vida sacerdotal</h2>
<p>Creemos que prepararse para el sacerdocio significa crecer en todas las dimensiones de la persona. Por eso, nuestra formación integra cuatro dimensiones fundamentales, que forman parte de un mismo proceso integral, gradual y personalizado.</p>
<div class="rejilla-objetivos">
<div class="tarjeta-objetivo"><h4>Humana</h4><p>Buscamos formar personas maduras, responsables, capaces de relacionarse y vivir en comunidad.</p></div>
<div class="tarjeta-objetivo"><h4>Espiritual</h4><p>Cultivamos una relación profunda con Dios mediante la oración, la fe y el encuentro con Jesucristo.</p></div>
<div class="tarjeta-objetivo"><h4>Intelectual</h4><p>Promovemos el estudio y la reflexión para comprender nuestra fe y prepararnos adecuadamente para el ministerio.</p></div>
<div class="tarjeta-objetivo"><h4>Pastoral</h4><p>Desarrollamos la capacidad de servir, acompañar y acercarnos a las realidades de nuestra Iglesia y sociedad.</p></div>
</div>
</div>
</section>

<section class="seccion seccion-crema" id="representantes">
<div class="contenedor">
<span class="etiqueta-seccion">Representantes</span>
<h2>Formadores y sacerdotes de la comunidad</h2>
<div class="rejilla-representantes">
<div class="tarjeta-representante"><div class="foto"><img src="assets/img/rep-mons-gustavo.jpg" alt="Mons. Gustavo"></div><h4>Mons. Gustavo</h4><p>Obispo</p></div>
<div class="tarjeta-representante"><div class="foto"><img src="assets/img/rep-mons-pedro.jpg" alt="Mons. Pedro"></div><h4>Mons. Pedro</h4><p>Obispo</p></div>
<div class="tarjeta-representante"><div class="foto"><img src="assets/img/rep-mons-mario.jpg" alt="Mons. Mario"></div><h4>Mons. Mario</h4><p>Obispo</p></div>
<div class="tarjeta-representante"><div class="foto"><img src="assets/img/rep-padre-ricardo.jpg" alt="Padre Ricardo"></div><h4>Padre Ricardo</h4><p>Formador</p></div>
<div class="tarjeta-representante"><div class="foto"><img src="assets/img/rep-padre-rene.jpg" alt="Padre René"></div><h4>Padre René</h4><p>Formador</p></div>
<div class="tarjeta-representante"><div class="foto"><img src="assets/img/rep-padre-rafa.jpg" alt="Padre Rafa"></div><h4>Padre Rafa</h4><p>Formador</p></div>
<div class="tarjeta-representante"><div class="foto"><img src="assets/img/rep-padre-luis.jpg" alt="Padre Luis"></div><h4>Padre Luis</h4><p>Formador</p></div>
<div class="tarjeta-representante"><div class="foto"><img src="assets/img/rep-padre-angel.jpg" alt="Padre Ángel"></div><h4>Padre Ángel</h4><p>Formador</p></div>
<div class="tarjeta-representante"><div class="foto"><img src="assets/img/rep-padre-hector.jpg" alt="Padre Héctor"></div><h4>Padre Héctor</h4><p>Formador</p></div>
</div>
</div>
</section>

<section class="cta-final">
<div class="contenedor">
<h2>¿Te sientes llamado a conocer más?</h2>
<p>Acércate a nosotros, visita el Seminario o apoya la misión formativa que llevamos a cabo cada día junto a la comunidad de Yucatán.</p>
<div class="cta-botones">
<a href="contacto.html" class="boton boton-dorado">Contáctanos """ + icon("flecha-d") + """</a>
<a href="donativos.html" class="boton boton-fantasma" style="border-color:#faf3e0;color:#faf3e0;">Quiero donar</a>
</div>
</div>
</section>

</main>
""" + footer()

write("index.html", contenido)
