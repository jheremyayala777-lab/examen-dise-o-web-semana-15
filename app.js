/* =========================================================
   GRÚAS EXPRESS - JAVASCRIPT
   CLAVES: BOTONES, FORMULARIO, VALIDACIÓN Y MENSAJES.
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // CLAVE: BOTONES DE CONSULTA DE SERVICIOS
  const botonesServicio = document.querySelectorAll(".btn-servicio");
  const formularioSolicitud = document.getElementById("formSolicitud");
  const selectorServicio = document.getElementById("selectServicio");

  botonesServicio.forEach((boton) => {
    boton.addEventListener("click", () => {
      const servicioElegido = boton.dataset.servicio;
      window.location.href = `contacto.html?servicio=${encodeURIComponent(servicioElegido)}`;
    });
  });

  // CLAVE: PRESELECCIÓN DEL SERVICIO DESDE LA URL
  if (selectorServicio) {
    const parametros = new URLSearchParams(window.location.search);
    const servicioURL = parametros.get("servicio");
    const serviciosPermitidos = ["auxilio", "recojo", "remolque"];
    if (serviciosPermitidos.includes(servicioURL)) selectorServicio.value = servicioURL;
  }

  // CLAVE: FORMULARIO DE SOLICITUD
  if (formularioSolicitud) {
    const campoNombre = document.getElementById("campoNombre");
    const campoTelefono = document.getElementById("campoTelefono");
    const campoCorreo = document.getElementById("campoCorreo");
    const campoUbicacion = document.getElementById("campoUbicacion");
    const campoMensaje = document.getElementById("campoMensaje");
    const respuesta = document.getElementById("respuestaFormulario");

    formularioSolicitud.addEventListener("submit", (evento) => {
      evento.preventDefault();
      respuesta.hidden = false;
      respuesta.classList.remove("error");
      respuesta.replaceChildren();

      // CLAVE: VALIDACIÓN DE CAMPOS OBLIGATORIOS
      const nombre = campoNombre.value.trim();
      const telefono = campoTelefono.value.trim();
      const servicio = selectorServicio.value;
      const telefonoLimpio = telefono.replace(/[\s()+-]/g, "");

      if (!nombre || !telefono || !servicio) {
        mostrarError("Completa el nombre, teléfono y tipo de servicio.");
        return;
      }
      if (!/^\d{7,15}$/.test(telefonoLimpio)) {
        mostrarError("Escribe un teléfono válido (entre 7 y 15 dígitos).");
        campoTelefono.focus();
        return;
      }
      if (campoCorreo.value && !campoCorreo.validity.valid) {
        mostrarError("Revisa el formato del correo electrónico.");
        campoCorreo.focus();
        return;
      }

      // CLAVE: RESUMEN DE DEMOSTRACIÓN (NO ENVÍA A INTERNET)
      const textoServicio = selectorServicio.options[selectorServicio.selectedIndex].text;
      const vehiculoSeleccionado = formularioSolicitud.querySelector('input[name="vehiculo"]:checked');
      const datos = [
        `Nombre: ${nombre}`,
        `Teléfono: ${telefono}`,
        `Servicio: ${textoServicio}`,
        `Vehículo: ${vehiculoSeleccionado ? vehiculoSeleccionado.value : "No especificado"}`,
        `Ubicación: ${campoUbicacion.value.trim() || "No especificada"}`,
        `Correo: ${campoCorreo.value.trim() || "No especificado"}`,
        `Mensaje: ${campoMensaje.value.trim() || "Sin mensaje adicional"}`
      ];
      const titulo = document.createElement("h3");
      titulo.textContent = "¡Solicitud validada correctamente!";
      const explicacion = document.createElement("p");
      explicacion.textContent = "Estos son los datos registrados en esta demostración:";
      const lista = document.createElement("ul");
      datos.forEach((dato) => {
        const item = document.createElement("li");
        item.textContent = dato;
        lista.appendChild(item);
      });
      const aviso = document.createElement("p");
      aviso.className = "nota-formulario";
      aviso.textContent = "Modo exposición: los datos solo se muestran en esta página; no se guardan ni se envían a un servidor.";
      respuesta.append(titulo, explicacion, lista, aviso);
      respuesta.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    // CLAVE: MOSTRAR ERRORES DE VALIDACIÓN
    function mostrarError(mensaje) {
      respuesta.classList.add("error");
      const texto = document.createElement("p");
      texto.textContent = mensaje;
      respuesta.appendChild(texto);
    }

    // CLAVE: BOTÓN PARA LIMPIAR EL FORMULARIO
    formularioSolicitud.addEventListener("reset", () => {
      respuesta.hidden = true;
      respuesta.classList.remove("error");
      respuesta.replaceChildren();
    });
  }

  // CLAVE: EFECTO VISUAL DE IMÁGENES
  document.querySelectorAll(".tarjeta img, .galeria-grid img").forEach((imagen) => {
    imagen.addEventListener("mouseenter", () => { imagen.style.filter = "brightness(.92)"; });
    imagen.addEventListener("mouseleave", () => { imagen.style.filter = "brightness(1)"; });
  });
});