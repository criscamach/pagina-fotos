// ============ LIGHTBOX: imagen a pantalla completa ============

// 1. Crear la caja oscura (overlay) que contendrá la imagen grande
const lightbox = document.createElement('div');
lightbox.classList.add('lightbox');
document.body.appendChild(lightbox);

// 2. Crear la imagen grande dentro de la caja
const imagenGrande = document.createElement('img');
lightbox.appendChild(imagenGrande);

// 3. Al hacer clic en cualquier foto de la galería, mostrarla en grande
const fotos = document.querySelectorAll('.galeria img');

fotos.forEach(function(foto) {
    foto.addEventListener('click', function() {
        imagenGrande.src = foto.src;   // La imagen grande usa la misma foto clickeada
        lightbox.classList.add('activo');
    });
});

// 4. Cerrar al hacer clic en la caja oscura
lightbox.addEventListener('click', function() {
    lightbox.classList.remove('activo');
});

// 5. Cerrar con la tecla Escape
document.addEventListener('keydown', function(evento) {
    if (evento.key === 'Escape') {
        lightbox.classList.remove('activo');
    }
});