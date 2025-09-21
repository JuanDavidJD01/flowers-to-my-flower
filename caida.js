const flowerContainer = document.querySelector('.flower-container');

//lista de rutas de imagenes
const flowerImages = [
    'img/flor1.png',
    'img/flor2.png',
    'img/flor3.png',
    'img/flor4.png',
    'img/flor5.png',
    'img/flor6.png',
];

function random(min, max) {
    return Math.random() * (max - min) + min;
}

function createFlower() {
    const flower = document.createElement('img');
    flower.classList.add('flower');

    //esto elige una imagen de una flor al azar de toda mi lista
    const randomImage = flowerImages[Math.floor(random(0, flowerImages.length))];
    flower.src = randomImage; //establece la ruta de la imagen
    flower.alt = "flor"; //texto alternativo por accesibilidad

    const xPos = random(0, window.innerWidth);
    flower.style.left = `${xPos}px`;

    const size = random(15, 40); //flores entre 15px y 40px
    flower.style.width = `${size}px`;
    flower.style.height = `${size}px`;

    const animDuration = random(8, 18); //duraciones entre 8 y 18 segundos
    flower.style.animationDuration = `${animDuration}s`;

    const animDelay = random(0, 10);
    flower.style.animationDelay = `${animDelay}s`;

    flowerContainer.appendChild(flower);

    //elimina la flor despues de que termine la animacion para no sobrecargar
    flower.addEventListener('animationend', () => {
        flower.remove();
    });
}

setInterval(createFlower, 300);

window.onload = () => {
    for (let i = 0; i < 20; i++) {
        createFlower();
    }
};