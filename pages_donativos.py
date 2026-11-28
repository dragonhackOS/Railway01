from build import head, header, footer, icon, write

TITLE = "Donativos | Seminario Conciliar de Yucatán"
DESC = "Conoce cómo realizar tu donativo y apoyar la labor formativa del Seminario Conciliar de Yucatán."

contenido = head(TITLE, DESC) + header("inicio") + """
<main class="principal">

<section class="encabezado-pagina">
<div class="hero-fondo"><img src="assets/img/obispo-saludo-kermes.jpg" alt="Comunidad apoyando al Seminario en la Súper Kermés"></div>
<div class="contenedor">
<p class="migas"><a href="index.html">Inicio</a> / Donativos</p>
<h1>Donativos</h1>
<p>Juntos hacemos posible nuestra misión. La formación de los futuros sacerdotes es una tarea que nos involucra a todos.</p>
</div>
</section>

<section class="seccion">
<div class="contenedor">
<span class="etiqueta-seccion">¿Cómo puedes realizar tu donativo?</span>
<h2>Tres pasos sencillos y seguros</h2>
<p>Si deseas colaborar con nosotros, puedes comunicarte directamente con alguna de nuestras oficinas. Ahí te proporcionaremos la información necesaria para realizar tu aportación de manera segura.</p>
<div class="rejilla-donativos">
<div class="tarjeta-donativo">
<span class="icono">""" + icon("telefono") + """</span>
<h4>1. Comunícate con nuestras oficinas</h4>
<p>Seminario Mayor: <span id="tel-mayor-don">+52 999 927 0777</span><br>Seminario Menor: <span id="tel-menor-don">+52 999 943 6025</span><br>Lunes a viernes 08:00&ndash;13:00 y 17:00&ndash;19:00, sábados 08:00&ndash;13:00.</p>
</div>
<div class="tarjeta-donativo">
<span class="icono">""" + icon("banco") + """</span>
<h4>2. Solicita los datos oficiales</h4>
<p>Al comunicarte con nosotros podrás solicitar la CLABE interbancaria. Verifica que el titular corresponda a Seminario de Yucatán A.R., RFC SYU0801215R4.</p>
</div>
<div class="tarjeta-donativo">
<span class="icono">""" + icon("manos") + """</span>
<h4>3. Comparte tu comprobante</h4>
<p>Una vez realizada tu transferencia, envíanos el comprobante por WhatsApp o entrégalo en nuestras oficinas para dar seguimiento a tu aportación.</p>
</div>
</div>

<div class="caja-datos-bancarios" style="margin-top:50px;">
<div class="dato-bancario"><strong>Titular</strong><span>Seminario de Yucatán A.R.</span></div>
<div class="dato-bancario"><strong>RFC</strong><span>SYU0801215R4</span></div>
<div class="dato-bancario"><strong>Seminario Mayor</strong><span>C. 18 #78 x 17, Itzimná, 97100 Mérida, Yucatán.</span></div>
<div class="dato-bancario"><strong>Seminario Menor</strong><span>Periférico Km 34, Jardines del Norte, 97305 Mérida, Yucatán.</span></div>
</div>
<p style="margin-top:28px;font-size:0.88rem;color:var(--texto-suave);">Por seguridad, nuestros datos bancarios deben solicitarse directamente en las oficinas. No publicamos cuentas ni códigos QR que no hayan sido proporcionados y verificados por nuestra institución.</p>
</div>
</section>

<section class="seccion seccion-crema">
<div class="contenedor">
<span class="etiqueta-seccion">¿A qué destinamos tu apoyo?</span>
<h2>Cada donativo transforma vocaciones</h2>
<div class="rejilla-donativos">
<div class="tarjeta-donativo">
<span class="icono">""" + icon("libro") + """</span>
<h4>Formación de seminaristas</h4>
<p>Apoyamos el proceso de formación de los jóvenes del Seminario Menor y del Seminario Mayor en sus distintas etapas de discernimiento, maduración y preparación.</p>
</div>
<div class="tarjeta-donativo">
<span class="icono">""" + icon("escudo") + """</span>
<h4>Sostenimiento de nuestras casas</h4>
<p>Contribuimos al mantenimiento de los espacios donde compartimos nuestra vida comunitaria, la oración, el estudio y los retiros.</p>
</div>
<div class="tarjeta-donativo">
<span class="icono">""" + icon("manos") + """</span>
<h4>Actividades pastorales y vocacionales</h4>
<p>Impulsamos las misiones, los retiros vocacionales, el Vocafest y nuestra presencia en las parroquias de la Arquidiócesis de Yucatán.</p>
</div>
</div>
</div>
</section>

<section class="cta-final">
<div class="contenedor">
<h2>Gracias por ser parte de nuestra misión</h2>
<p>Cada aportación representa mucho más que una ayuda económica: es una muestra de confianza, solidaridad y compromiso con la formación de quienes algún día estarán al servicio de Dios y de su pueblo.</p>
<div class="cta-botones">
<a href="contacto.html" class="boton boton-dorado">Contáctanos """ + icon("flecha-d") + """</a>
</div>
</div>
</section>

</main>
""" + footer()

write("donativos.html", contenido)
