from build import head, header, footer, icon, write

contenido = head(
    "Página no encontrada | Seminario Conciliar de Yucatán",
    "La página que buscas no existe en el sitio del Seminario Conciliar de Yucatán.",
) + header("inicio") + """
<main class="principal">
<section class="encabezado-pagina" style="padding-bottom:160px;">
<div class="hero-fondo"><img src="assets/img/templo-fachada-comunidad.jpg" alt="Fachada del Seminario Conciliar de Yucatán"></div>
<div class="contenedor">
<h1>404</h1>
<p>La página que buscas no se encuentra disponible. Vuelve al inicio para seguir explorando el sitio.</p>
<a href="index.html" class="boton boton-dorado" style="margin-top:24px;display:inline-flex;">Volver al inicio """ + icon("flecha-d") + """</a>
</div>
</section>
</main>
""" + footer()

write("404.html", contenido)
