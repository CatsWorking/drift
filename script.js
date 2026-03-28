// Get the canvas element
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

// Set the canvas dimensions
canvas.width = 800;
canvas.height = 600;

// Define the car object
const car = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    width: 50,
    height: 50,
    speed: 0,
    angle: 0,
    drift: false
};

// Define the track
const track = [
    { x: 100, y: 100 },
    { x: 700, y: 100 },
    { x: 700, y: 500 },
    { x: 100, y: 500 }
];

// Draw the track
function drawTrack() {
    ctx.beginPath();
    ctx.moveTo(track[0].x, track[0].y);
    for (let i = 1; i < track.length; i++) {
        ctx.lineTo(track[i].x, track[i].y);
    }
    ctx.closePath();
    ctx.stroke();
}

// Draw the car
function drawCar() {
    ctx.save();
    ctx.translate(car.x, car.y);
    ctx.rotate(car.angle);
    ctx.fillStyle = 'red';
    ctx.fillRect(-car.width / 2, -car.height / 2, car.width, car.height);
    ctx.restore();
}

// Update the car position
function updateCar() {
    car.x += Math.cos(car.angle) * car.speed;
    car.y += Math.sin(car.angle) * car.speed;

    // Check for collision with the track
    for (let i = 0; i < track.length; i++) {
        const trackPoint = track[i];
        const distance = Math.sqrt(Math.pow(car.x - trackPoint.x, 2) + Math.pow(car.y - trackPoint.y, 2));
        if (distance < 50) {
            car.drift = true;
        }
    }

    // Apply drift
    if (car.drift) {
        car.angle += 0.1;
        car.speed *= 0.9;
    }
}

// Handle keyboard input
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
        car.speed += 0.1;
    } else if (e.key === 'ArrowDown') {
        car.speed -= 0.1;
    } else if (e.key === 'ArrowLeft') {
        car.angle -= 0.1;
    } else if (e.key === 'ArrowRight') {
        car.angle += 0.1;
    }
});

// Main game loop
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawTrack();
    drawCar();
    updateCar();
    requestAnimationFrame(gameLoop);
}

gameLoop();
