const flowerContainer = document.querySelector('.flower-container-emojis');

const flowers = ['🌼', '🌻', '🏵️'];

function random(min, max) {
    return Math.random() * (max - min) + min;
}

function createFlower() {
    const flower = document.createElement('div');
    flower.classList.add('flower');

    const randomFlower = flowers[Math.floor(random(0, flowers.length))];
    flower.textContent = randomFlower;

    const xPos = random(0, window.innerWidth);
    flower.style.left = `${xPos}px`;

    const animDuration = random(5, 15);
    flower.style.animationDuration = `${animDuration}s`;

    const animDelay = random(0, 10);
    flower.style.animationDelay = `${animDelay}s`;
    
    flowerContainer.appendChild(flower);

    flower.addEventListener('animationend', () => {
        flower.remove();
    });
}

setInterval(createFlower, 300);