// Función para controlar el acordeón interactivo de los temas
function toggleAcordeon(cabecera) {
    // Obtenemos el elemento padre (el div .item-acordeon)
    const itemParent = cabecera.parentElement;
    
    // Obtenemos todos los ítems del acordeón para cerrar los que estén abiertos
    const todosLosItems = document.querySelectorAll('.item-acordeon');
    
    todosLosItems.forEach(item => {
        // Si el ítem actual no es el que clicamos, y está abierto, lo cerramos
        if (item !== itemParent && item.classList.contains('activo')) {
            item.classList.remove('activo');
        }
    });

    // Cambiamos el estado del ítem que clicamos (si está cerrado lo abre, si está abierto lo cierra)
    itemParent.classList.toggle('activo');
}

// Función para el botón de agradecimiento final
function finalizarPagina() {
    const boton = document.getElementById('btnFinal');
    
    // Cambiamos el texto del botón y el estilo para interactuar con el usuario
    boton.innerText = "¡Mensaje Enviado! 😊";
    boton.style.backgroundColor = "#28a745"; // Verde de éxito
    boton.disabled = true; // Desactivamos el botón

    // Mostramos una alerta personalizada
    setTimeout(() => {
        alert("¡Muchas gracias por revisar mi evidencia de comunicaciones! Tu feedback es bienvenido.");
    }, 200); // Pequeño retraso para que cambie el botón primero
}