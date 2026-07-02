
$(document).ready(function () {

    // 1. Mostrar/Ocultar menú con Click
    $("#boton-menu").on("click", function () {
        $("#menu-lateral").slideToggle("fast");
    });

    // 2. Controlar envío del Formulario con Submit
    $("#formulario-registro").on("submit", function (evento) {
        if (!$("#check-terminos").is(":checked")) {
            evento.preventDefault(); // Cancela el envío real de la página
            alert("⚠️ ¡Acción bloqueada! Debes marcar la casilla de términos.");
        } else {
            evento.preventDefault(); // Evitamos recarga en este ejemplo simulado
            alert("✅ ¡Formulario enviado de manera exitosa!");
        }
    });

    // 3. Contador de letras con Keyup
    $("#cuadro-comentario").on("keyup", function () {
        var cantidadLetras = $(this).val().length;
        $("#contador").text(cantidadLetras + " / 200 caracteres");
    });

    // 4. Cambiar prefijo con Change
    $("#selector-pais").on("change", function () {
        var paisSeleccionado = $(this).val();
        if (paisSeleccionado === "chile") {
            $("#prefijo-telefonico").text("+56");
        } else if (paisSeleccionado === "mexico") {
            $("#prefijo-telefonico").text("+52");
        } else {
            $("#prefijo-telefonico").text("--");
        }
    });

    // 5. Efectos visuales con Mouseenter y Mouseleave
    $(".tarjeta-producto").on("mouseenter", function () {
        $(this).css({
            "opacity": "0.7",
            "border-color": "#3498db"
        });
    });
    $(".tarjeta-producto").on("mouseleave", function () {
        $(this).css({
            "opacity": "1.0",
            "border-color": "#ddd"
        });
    });

    // 6. Mensajes dinámicos con Focus y Blur
    $("#input-password").on("focus", function () {
        $("#mensaje-ayuda").text("💡 Tip: Usa mayúsculas, números y al menos 8 caracteres.");
    });
    $("#input-password").on("blur", function () {
        $("#mensaje-ayuda").text(""); // Borra el mensaje cuando el usuario sale del input
    });

    // 7. Botón inteligente con Scroll del navegador
    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 200) {
            $("#btn-subir").fadeIn("fast"); // Aparece si bajas más de 200px
        } else {
            $("#btn-subir").fadeOut("fast"); // Se esconde si estás arriba
        }
    });

    // Acción para que el botón de scroll realmente regrese arriba
    $("#btn-subir").on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, "slow");
    });

});
