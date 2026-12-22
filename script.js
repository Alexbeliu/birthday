const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let particles = [];
const colors = ['#ff4d6d', '#ffd166', '#06d6a0', '#4cc9f0', '#f72585', '#ffffff'];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

function fireConfetti(count = 120) {
    const wasEmpty = particles.length === 0;
    for (let i = 0; i < count; i++) {
        particles.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: (Math.random() - 0.5) * 18,
            vy: (Math.random() - 0.7) * 18,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            gravity: 0.35,
            rotation: Math.random() * 360,
            rSpeed: (Math.random() - 0.5) * 10
        });
    }
    if (wasEmpty) animateConfetti();
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.rSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * Math.PI / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();

        if (p.y > canvas.height + 20) {
            particles.splice(i, 1);
        }
    }
    if (particles.length > 0) {
        requestAnimationFrame(animateConfetti);
    }
}

function openCard() {
    document.getElementById('intro-screen').classList.add('hidden');
    document.getElementById('main-content').classList.add('visible');
    fireConfetti(150);
}

let blownCount = 0;
function blowCandle(el) {
    if (el.classList.contains('blown')) return;
    el.classList.add('blown');
    blownCount++;

    if (blownCount === 3) {
        document.getElementById('wish-status').textContent = '✨ Ура! Желание отправлено во Вселенную и точно сбудется!';
        fireConfetti(180);
    }
}

function showGift() {
    const coupon = document.getElementById('coupon');
    coupon.style.display = 'block';
    fireConfetti(100);
}