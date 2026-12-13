const bgMusic = document.getElementById("bgMusic");
const envelopeScreen = document.getElementById("envelopeScreen");
const openEnvelopeBtn = document.getElementById("openEnvelopeBtn");
const musicToggle = document.getElementById("musicToggle");
const musicDisc = document.getElementById("musicDisc");
const musicLabel = document.getElementById("musicLabel");

function playMusic() {
    bgMusic.play().then(() => {
        musicDisc.classList.add("spinning");
        musicLabel.textContent = "Lagu Nyala";
    }).catch(() => {
        musicDisc.classList.remove("spinning");
        musicLabel.textContent = "Putar Lagu";
    });
}

openEnvelopeBtn.addEventListener("click", () => {
    envelopeScreen.classList.add("hidden");
    playMusic();
    launchConfetti(40);
    revealVisiblePhotos();
});

musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
        playMusic();
    } else {
        bgMusic.pause();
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
        cdCaption.textContent = "Hari Ini Ulang Tahun Sayang! 🎉";
        cdGrid.innerHTML = `<div style="grid-column: 1 / -1; font-family: 'Caveat', cursive; font-size: 1.65rem; color: #d96b6b; padding: 4px;">Selamat Ulang Tahun Cantikku! ❤️</div>`;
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

// Animasi Muncul Bertahap Foto
const photoItems = document.querySelectorAll(".photo-item");

function revealVisiblePhotos() {
    photoItems.forEach((card, idx) => {
        setTimeout(() => {
            card.classList.add("visible");
        }, idx * 200);
    });
}

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 }
    );
    photoItems.forEach((card) => observer.observe(card));
} else {
    revealVisiblePhotos();
}

// Catatan Tambahan
const extraNoteBtn = document.getElementById("extraNoteBtn");
const secretPs = document.getElementById("secretPs");

extraNoteBtn.addEventListener("click", () => {
    secretPs.classList.toggle("show");
    extraNoteBtn.textContent = secretPs.classList.contains("show") ?
        "Tutup catatan kecil 🙈" :
        "Buka catatan kecil di bawah 💌";
});

// Lightbox Foto
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");
const lbClose = document.getElementById("lbClose");

photoItems.forEach((card) => {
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

// Tiup Lilin
const cakeBox = document.getElementById("cakeBox");
const candleFlame = document.getElementById("candleFlame");
const wishHint = document.getElementById("wishHint");
const relightBtn = document.getElementById("relightBtn");

cakeBox.addEventListener("click", () => {
    if (!candleFlame.classList.contains("out")) {
        candleFlame.classList.add("out");
        wishHint.textContent = "Yeay! Semoga semua doa kamu terkabul ya Sayang 🎉";
        relightBtn.hidden = false;
        launchConfetti(60);
    }
});

relightBtn.addEventListener("click", () => {
    candleFlame.classList.remove("out");
    wishHint.textContent = "berdoa dulu dalam hati, habis itu ketuk apinya buat tiup";
    relightBtn.hidden = true;
});

// Kartu Janji Manis
const promises = [
    "Di tahun baru ini, aku janji bakal selalu dengerin semua cerita kamu tanpa nyela 🤗",
    "Aku bakal belajar lebih peka dan ngurangin sifat nyebelin aku biar kamu senyum terus 🥰",
    "Kapan pun kamu lagi capek atau bad mood, aku siap beliin makanan kesukaan kamu 🍰",
    "Kita bakal jalan ke lebih banyak tempat seru dan nambah foto bareng lagi 📸",
    "Aku bakal selalu dukung apa pun yang lagi kamu perjuangin, gak bakal ninggalin kamu sendirian ❤️",
    "Kalau kamu lagi ngambek, aku janji bakal sabar ngebujuk princess aku sampai ketawa lagi 😘"
];

let lastPromiseIdx = -1;
const gachaCard = document.getElementById("gachaCard");
const gachaBadge = document.getElementById("gachaBadge");
const gachaResult = document.getElementById("gachaResult");
const gachaBtn = document.getElementById("gachaBtn");

gachaBtn.addEventListener("click", () => {
    let idx;
    do {
        idx = Math.floor(Math.random() * promises.length);
    } while (idx === lastPromiseIdx && promises.length > 1);
    lastPromiseIdx = idx;

    gachaCard.classList.remove("pop");
    void gachaCard.offsetWidth;
    gachaCard.classList.add("pop");

    gachaBadge.textContent = `Kartu #${idx + 1}`;
    gachaResult.textContent = promises[idx];
});

// Peluk Virtual Capybara
const virtualHugBtn = document.getElementById("virtualHugBtn");
const hugCounterEl = document.getElementById("hugCounter");
const hugMsgEl = document.getElementById("hugMsg");
const capyStage = document.getElementById("capyStage");
const emojiBurstLayer = document.getElementById("emojiBurstLayer");

let hugCount = 0;
let capyTimeout = null;
const hugNotes = [
    "Peluk hangat terkirim! Jangan capek-capek ya cantikku 🦫",
    "Puk-puk sayang, semoga hari ini hati kamu selalu adem 🤗",
    "Capybara aja santai, kamu juga jangan stres lama-lama ya 🍊",
    "Peluk erat banget buat princess aku yang paling sabar ❤️",
    "Nanti kalau ketemu langsung aku peluk beneran ya 😘"
];

function spawnEmojiBurst(originX, originY) {
    const icons = ["🦫", "❤️", "🤗", "🍊", "✨"];
    for (let i = 0; i < 14; i++) {
        const el = document.createElement("span");
        el.className = "burst-emoji";
        el.textContent = icons[Math.floor(Math.random() * icons.length)];
        el.style.left = `${originX}px`;
        el.style.top = `${originY}px`;

        const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.4;
        const distance = 80 + Math.random() * 110;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance - 40;
        const rot = (Math.random() - 0.5) * 60;

        el.style.setProperty("--tx", `${tx}px`);
        el.style.setProperty("--ty", `${ty}px`);
        el.style.setProperty("--rot", `${rot}deg`);

        emojiBurstLayer.appendChild(el);
        setTimeout(() => el.remove(), 1250);
    }
}

virtualHugBtn.addEventListener("click", () => {
    hugCount += 1;
    hugCounterEl.textContent = hugCount;
    hugMsgEl.textContent = hugNotes[hugCount % hugNotes.length];

    capyStage.classList.add("cuddle");
    clearTimeout(capyTimeout);
    capyTimeout = setTimeout(() => {
        capyStage.classList.remove("cuddle");
    }, 1400);

    const rect = virtualHugBtn.getBoundingClientRect();
    spawnEmojiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
});

// Konfeti Kertas
const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");
let confettis = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const palette = ["#d96b6b", "#e8a598", "#f7e6b5", "#a8c6b8", "#d4a373"];

function launchConfetti(amount = 45) {
    for (let i = 0; i < amount; i++) {
        confettis.push({
            x: Math.random() * canvas.width,
            y: -15 - Math.random() * 120,
            w: 7 + Math.random() * 5,
            h: 4 + Math.random() * 4,
            color: palette[Math.floor(Math.random() * palette.length)],
            vx: (Math.random() - 0.5) * 2.2,
            vy: 2 + Math.random() * 3,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.1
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