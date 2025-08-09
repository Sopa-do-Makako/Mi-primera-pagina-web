document.getElementById('botonSaludo').addEventListener('click', function() {
    var mensaje = document.getElementById('mensaje');
    mensaje.textContent = 'Te la creíste we xdd.';

    var imgNueva = document.createElement('img');
    imgNueva.src = 'Rat_dance/te la creiste we xd.jfif';
    imgNueva.id = 'imagenNueva';
    imgNueva.style.marginTop = '20px';
    imgNueva.style.maxWidth = '300px';
    mensaje.parentNode.insertBefore(imgNueva, mensaje.nextSibling);
});
