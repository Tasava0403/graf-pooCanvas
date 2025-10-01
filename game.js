// Canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Clase Ball (Pelota)
class Ball {
    constructor(x, y, radius, speedX, speedY, color) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.speedX = speedX;
        this.speedY = speedY;
        this.color = color;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.closePath();
    }

    move() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Colisión con arriba y abajo
        if (this.y - this.radius <= 0 || this.y + this.radius >= canvas.height) {
            this.speedY = -this.speedY;
        }
    }

    reset() {
        this.x = canvas.width / 2;
        this.y = canvas.height / 2;
        this.speedX = -this.speedX; // Cambia dirección al resetear
    }
}

// Clase Paddle (Paleta)
class Paddle {
    constructor(x, y, width, height, isPlayerControlled = false) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.isPlayerControlled = isPlayerControlled;
        this.speed = 5;
    }

    draw(color) {
        ctx.fillStyle = color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    move(direction) {
        if (direction === 'up' && this.y > 0) {
            this.y -= this.speed;
        } else if (direction === 'down' && this.y + this.height < canvas.height) {
            this.y += this.speed;
        }
    }

    // Movimiento automático (IA)
    autoMove(ball) {
        if (ball.y < this.y + this.height / 2) {
            this.y -= this.speed;
        } else if (ball.y > this.y + this.height / 2) {
            this.y += this.speed;
        }
    }
}

// Clase Game (Controla el juego)
class Game {
    constructor() {
        // Array de bolas con distintos tamaños, velocidades y colores
        this.balls = [
            new Ball(canvas.width / 2, canvas.height / 2, 10, 4, 4, "white"),
            new Ball(canvas.width / 2, canvas.height / 2, 5, 2, 2, "orange"),
            new Ball(canvas.width / 2, canvas.height / 2, 3, 1, 1, "brown"),
            new Ball(canvas.width / 2, canvas.height / 2, 12, 5, 5, "green"),
            new Ball(canvas.width / 2, canvas.height / 2, 8, 3, 3, "yellow")
        ];
        this.paddle1 = new Paddle(0, canvas.height / 2 - 50, 10, 200, true); // jugador
        this.paddle2 = new Paddle(canvas.width - 10, canvas.height / 2 - 50, 10, 100); // CPU
        this.keys = {}; // Captura de teclas
    }

    draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Dibujar bolas
        this.balls.forEach(ball => ball.draw());

        // Dibujar paletas
        this.paddle1.draw("red");
        this.paddle2.draw("green");
    }

    update() {
        this.balls.forEach(ball => {
            ball.move();

            // Movimiento paleta 1 (jugador)
            if (this.keys['ArrowUp']) this.paddle1.move('up');
            if (this.keys['ArrowDown']) this.paddle1.move('down');

            // Paleta 2 (IA sigue la primera bola blanca)
            this.paddle2.autoMove(this.balls[0]);

            // Colisiones con paddle1
            if (ball.x - ball.radius <= this.paddle1.x + this.paddle1.width &&
                ball.y >= this.paddle1.y && ball.y <= this.paddle1.y + this.paddle1.height) {
                ball.speedX = -ball.speedX;
            }

            // Colisiones con paddle2
            if (ball.x + ball.radius >= this.paddle2.x &&
                ball.y >= this.paddle2.y && ball.y <= this.paddle2.y + this.paddle2.height) {
                ball.speedX = -ball.speedX;
            }

            // Si la bola sale de los lados, se reinicia
            if (ball.x - ball.radius <= 0 || ball.x + ball.radius >= canvas.width) {
                ball.reset();
            }
        });
    }

    handleInput() {
        window.addEventListener('keydown', e => this.keys[e.key] = true);
        window.addEventListener('keyup', e => this.keys[e.key] = false);
    }

    run() {
        this.handleInput();
        const gameLoop = () => {
            this.update();
            this.draw();
            requestAnimationFrame(gameLoop);
        };
        gameLoop();
    }
}

// Crear y ejecutar el juego
const game = new Game();
game.run();
