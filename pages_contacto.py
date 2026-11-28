from build import head, header, footer, icon, write

TITLE = "Contacto | Seminario Conciliar de Yucatán"
DESC = "Direcciones, mapa, teléfonos, horarios y redes sociales del Seminario Conciliar de Yucatán en Mérida, Yucatán."

contenido = head(TITLE, DESC) + header("contacto") + """
<main class="principal">

<section class="encabezado-pagina">
<div class="hero-fondo"><img src="assets/img/templo-fachada-comunidad.jpg" alt="Fachada del Seminario Conciliar de Yucatán"></div>
<div class="contenedor">
<p class="migas"><a href="index.html">Inicio</a> / Contacto</p>
<h1>Contacto</h1>
<p>Queremos mantener siempre abiertas las puertas para quienes desean conocernos, acercarse a nuestra comunidad o solicitar información sobre nuestra labor formativa.</p>
</div>
</section>

<section class="seccion">
<div class="contenedor">
<span class="etiqueta-seccion">Direcciones y mapa</span>
<h2>Visítanos</h2>
<p>Contamos con dos sedes en la ciudad de Mérida: el Seminario Mayor, ubicado en Itzimná, y el Seminario Menor San Felipe de Jesús, sobre la carretera Mérida&ndash;Conkal.</p>
<div class="rejilla-contacto">
<div class="mapa-caja">
<iframe src="https://www.openstreetmap.org/export/embed.html?bbox=-89.6450%2C21.0050%2C-89.5950%2C21.0550&amp;layer=mapnik&amp;marker=21.0300%2C-89.6200" title="Mapa de ubicación del Seminario Conciliar de Yucatán en Mérida"></iframe>
</div>
<div>
<div class="tarjeta-direccion">
<h4>Seminario Mayor &mdash; Itzimná</h4>
<p>C. 18 #78 x 17, Itzimná, 97100 Mérida, Yucatán.</p>
</div>
<div class="tarjeta-direccion">
<h4>Seminario Menor &mdash; San Felipe de Jesús</h4>
<p>Periférico Km 34, Jardines del Norte, 97305 Mérida, Yucatán.</p>
</div>
<a href="https://www.google.com/maps/search/?api=1&query=Seminario+Conciliar+de+Yucat%C3%A1n+Itzimn%C3%A1+M%C3%A9rida" target="_blank" rel="noopener" class="boton boton-vino" id="enlace-maps">Abrir en Maps """ + icon("flecha-d") + """</a>
</div>
</div>
</div>
</section>

<section class="seccion seccion-crema" id="telefonos">
<div class="contenedor">
<span class="etiqueta-seccion">Teléfonos</span>
<h2>Comunícate con nosotros</h2>
<div class="rejilla-telefonos">
<div class="tarjeta-telefono"><span class="icono">""" + icon("telefono") + """</span><div><strong>Seminario Mayor</strong><span id="tel-mayor">+52 999 927 0777</span></div></div>
<div class="tarjeta-telefono"><span class="icono">""" + icon("telefono") + """</span><div><strong>Seminario Menor</strong><span id="tel-menor">+52 999 943 6025</span></div></div>
<div class="tarjeta-telefono" id="fila-correo" hidden><span class="icono">""" + icon("correo") + """</span><div><strong>Correo electrónico</strong><a id="correo-contacto" href="#"></a></div></div>
</div>
</div>
</section>

<section class="seccion" id="horarios">
<div class="contenedor">
<span class="etiqueta-seccion">Horarios de atención</span>
<h2>Cuándo podemos recibirte</h2>
<table class="tabla-horarios">
<thead>
<tr><th>Día</th><th>Atención</th></tr>
</thead>
<tbody>
<tr><td>Lunes a viernes</td><td id="horario-semana">08:00 &ndash; 13:00 y 17:00 &ndash; 19:00</td></tr>
<tr><td>Sábado</td><td id="horario-sabado">08:00 &ndash; 13:00</td></tr>
</tbody>
</table>
</div>
</section>

<section class="seccion seccion-vino" id="redes">
<div class="contenedor">
<span class="etiqueta-seccion">Redes sociales</span>
<h2 style="text-align:center;">Síguenos en nuestras redes</h2>
<div class="redes-grande">
<a href="#" data-social="facebook" aria-label="Facebook">""" + icon("facebook") + """</a>
<a href="#" data-social="instagram" aria-label="Instagram">""" + icon("instagram") + """</a>
<a href="#" data-social="youtube" aria-label="YouTube">""" + icon("youtube") + """</a>
<a href="#" data-social="whatsapp" aria-label="WhatsApp">""" + icon("whatsapp") + """</a>
</div>
</div>
</section>

</main>
""" + footer()

write("contacto.html", contenido)
