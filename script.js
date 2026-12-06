
// PAGE NAVIGATION

function goToPage(pageNumber) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById("page" + pageNumber)
        .classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// NEW YEAR COUNTDOWN


function updateCountdown() {

    // January 1, 2027, exactly 12 AM Indian time
   const newYear = new Date("2027-01-01T00:00:00+05:30").getTime();
    const now = Date.now();

    const difference = newYear - now;

    const startButton = document.getElementById("startButton");
    const message = document.getElementById("countdownMessage");

    if (difference <= 0) {

        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";

        startButton.disabled = false;
        startButton.innerHTML = "Start the Surprise ✨";

        message.innerHTML = "HAPPY NEW YEAR 2027! 🎆❤️";

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

    startButton.disabled = true;

    message.innerHTML =
        "Your surprise unlocks on January 1, 2027 at midnight! ❤️";
}

updateCountdown();

setInterval(updateCountdown, 1000);


// BEST FRIEND YES

function bestFriendYes() {

    goToPage(3);
    startFireworks();

}


// CHOCOLATE YES

function chocolateYes() {

    goToPage(6);
    startFireworks();

}


// FINAL FEEDBACK

function finalAnswer(answer) {

    document.getElementById("finalMessage").innerHTML =
        answer + "<br>Thank you for being my bestie! ❤️";

    startFireworks();

}


// MOVING NO BUTTONS

function moveNoButton(button) {

    const rect = button.getBoundingClientRect();

    const padding = 12;

    const maxX = Math.max(
        padding,
        window.innerWidth - rect.width - padding
    );

    const maxY = Math.max(
        padding,
        window.innerHeight - rect.height - padding
    );

    let newX = padding + Math.random() * (maxX - padding);
    let newY = padding + Math.random() * (maxY - padding);

    // Try to keep the button away from its previous position

    if (
        Math.abs(newX - rect.left) < 100 &&
        Math.abs(newY - rect.top) < 80
    ) {
        newX = Math.max(padding, maxX - newX);
        newY = Math.max(padding, maxY - newY);
    }

    button.style.position = "fixed";
    button.style.left = newX + "px";
    button.style.top = newY + "px";
    button.style.margin = "0";
}


// Add movement to all three NO buttons

document.querySelectorAll(".no-btn").forEach(button => {

    // Laptop: move when cursor approaches

    button.addEventListener("pointerenter", () => {
        moveNoButton(button);
    });

    // Phone: move when someone touches it

    button.addEventListener("touchstart", event => {
        event.preventDefault();
        moveNoButton(button);
    }, { passive: false });

    // If someone manages to click it, move again

    button.addEventListener("click", event => {
        event.preventDefault();
        moveNoButton(button);
    });

});


// FIREWORKS ANIMATION

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let fireworksRunning = false;
let fireworkInterval = null;

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


function createFirework() {

    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.65;

    const colors = [
        "#FFD700",
        "#FFFFFF",
        "#FFA500",
        "#FF69B4"
    ];

    for (let i = 0; i < 60; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            life: 100,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ]

        });

    }

}


function animateFireworks() {

    if (!fireworksRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {

        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.03;
        p.life--;

        ctx.beginPath();

        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);

        ctx.fillStyle = p.color;
        ctx.fill();

        if (p.life <= 0) {
            particles.splice(index, 1);
        }

    });

    requestAnimationFrame(animateFireworks);

}


function startFireworks() {

    if (fireworksRunning) return;

    fireworksRunning = true;

    animateFireworks();

    createFirework();

    fireworkInterval = setInterval(() => {
        createFirework();
    }, 900);

}
