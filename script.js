const bgMusic = document.getElementById("bgMusic");
const envelopeScreen = document.getElementById("envelopeScreen");
const openEnvelopeBtn = document.getElementById("openEnvelopeBtn");
const musicToggle = document.getElementById("musicToggle");
const musicDisc = document.getElementById("musicDisc");
const musicLabel = document.getElementById("musicLabel");

let isPlaying = false;

function playMusic() {
    bgMusic.play().then(() => {
        isPlaying = true;
        musicDisc.classList.add("spinning");
        musicLabel.textContent = "Lagu Nyala";
    }).catch(() => {
        isPlaying = false;
        musicDisc.classList.remove("spinning");
        musicLabel.textContent = "Putar Lagu";
    });
}

// Buka Amplop & Mulai Lagu
openEnvelopeBtn.addEventListener("click", () => {
    envelopeScreen.classList.add("hidden");
    playMusic();
    launchConfetti(45);
});

// Toggle Putar / Jeda Lagu
musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
        playMusic();
    } else {
        bgMusic.pause();
        isPlaying = false;
        musicDisc.classList.remove("spinning");
        musicLabel.textContent = "Lagu Jeda";
    }
});

// Hitung Mundur ke 14 Desember 2026 (WIB)
const targetDate = new Date("2026-12-14T00:00:00+07:00").getTime();
const cdCaption = document.getElementById("cdCaption");
const cdGrid = document.getElementById("cdGrid");

function updateCountdown() {
    const now = Date.now();
    const diff = targetDate - now;

    if (diff <= 0) {
        cdCaption.textContent = "Hari Ini Ulang Tahun Sayang! 🎉🎂";
        cdGrid.innerHTML = `<div style="grid-column: 1 / -1; font-family: 'Gaegu', cursive; font-size: 1.45rem; color: #e56b70; padding: 6px;">Selamat Ulang Tahun Cantikku! ❤️</div>`;
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = String(d).padStart(2, "0");
    document.getElementById("hours").textContent = String(h).padStart(2, "0");
    document.getElementById("minutes").textContent = String(m).padStart(2, "0");
    document.getElementById("seconds").textContent = String(s).padStart(2, "0");
}
setInterval(updateCountdown, 1000);
updateCountdown();

// Tombol P.S. Rahasia
const extraNoteBtn = document.getElementById("extraNoteBtn");
const secretPs = document.getElementById("secretPs");

extraNoteBtn.addEventListener("click", () => {
    secretPs.classList.toggle("show");
    extraNoteBtn.textContent = secretPs.classList.contains("show") ?
        "Tutup P.S. Rahasia 🙈" :
        "Baca P.S. Rahasia 💌";
});

// Lightbox Foto Polaroid
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");
const lbClose = document.getElementById("lbClose");

document.querySelectorAll(".polaroid").forEach((card) => {
    card.addEventListener("click", () => {
        const img = card.querySelector("img");
        lbImg.src = img.src;
        lbCaption.textContent = card.dataset.caption || "";
        lightbox.classList.add("open");
    });
});

lbClose.addEventListener("click", () => lightbox.classList.remove("open"));
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("open");
});

// Interaksi Tiup Lilin Kue
const cakeBox = document.getElementById("cakeBox");
const candleFlame = document.getElementById("candleFlame");
const wishHint = document.getElementById("wishHint");
const relightBtn = document.getElementById("relightBtn");

cakeBox.addEventListener("click", () => {
    if (!candleFlame.classList.contains("out")) {
        candleFlame.classList.add("out");
        wishHint.textContent = "Yeay! Semoga semua doa & harapanmu terkabul ya Sayang 🎉✨";
        relightBtn.hidden = false;
        launchConfetti(70);
    }
});

relightBtn.addEventListener("click", () => {
    candleFlame.classList.remove("out");
    wishHint.textContent = "Pejamin mata sebentar, berdoa, lalu ketuk apinya buat tiup lilin";
    relightBtn.hidden = true;
});

// Konfeti Kertas Pastel
const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");
let confettis = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const palette = ["#e56b70", "#ffb5a7", "#fcd5ce", "#ffd166", "#a8dadc", "#cdb4db"];

function launchConfetti(amount = 50) {
    for (let i = 0; i < amount; i++) {
        confettis.push({
            x: Math.random() * canvas.width,
            y: -15 - Math.random() * 120,
            w: 7 + Math.random() * 6,
            h: 4 + Math.random() * 5,
            color: palette[Math.floor(Math.random() * palette.length)],
            vx: (Math.random() - 0.5) * 2.5,
            vy: 2 + Math.random() * 3.2,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.12
        });
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = confettis.length - 1; i >= 0; i--) {
        const c = confettis[i];
        c.x += c.vx;
        c.y += c.vy;
        c.rot += c.vRot;

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();

        if (c.y > canvas.height + 20) {
            confettis.splice(i, 1);
        }
    }
    requestAnimationFrame(animateConfetti);
}
animateConfetti();