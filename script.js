
const intro = document.getElementById("intro");
const main = document.getElementById("main");
const openBtn = document.getElementById("openBtn");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicPlayer = document.getElementById("musicPlayer");
const playPause = document.getElementById("playPause");
const nextSong = document.getElementById("nextSong");
const prevSong = document.getElementById("prevSong");
const songName = document.getElementById("songName");

// =================================
// MUSIC PLAYLIST
// =================================

const songs = [
    {
        name: "Birthday Melody",
        file: "song1.mp3"
    },
    {
        name: "Sweet Celebration",
        file: "song2.mp3"
    },
    {
        name: "A Special Day",
        file: "song3.mp3"
    }
];

let currentSong = 0;

function loadSong(index) {
    currentSong = (index + songs.length) % songs.length;

    music.src = songs[currentSong].file;
    songName.textContent = songs[currentSong].name;
}

loadSong(0);

async function playMusic() {
    try {
        await music.play();

        playPause.textContent = "Ⅱ";
        musicBtn.textContent = "♫ Playing";
        musicPlayer.classList.add("playing");

    } catch (error) {
        musicBtn.textContent = "♫ Music";
    }
}

function pauseMusic() {
    music.pause();

    playPause.textContent = "▶";
    musicBtn.textContent = "♫ Music";
    musicPlayer.classList.remove("playing");
}

playPause.addEventListener("click", () => {
    if (music.paused) {
        playMusic();
    } else {
        pauseMusic();
    }
});

musicBtn.addEventListener("click", () => {
    if (music.paused) {
        playMusic();
    } else {
        pauseMusic();
    }
});

nextSong.addEventListener("click", () => {
    loadSong(currentSong + 1);
    playMusic();
});

prevSong.addEventListener("click", () => {
    loadSong(currentSong - 1);
    playMusic();
});

music.addEventListener("ended", () => {
    loadSong(currentSong + 1);
    playMusic();
});


// =================================
// OPEN THE WEBSITE
// =================================

openBtn.addEventListener("click", () => {

    intro.style.opacity = "0";

    setTimeout(() => {

        intro.style.display = "none";
        main.classList.remove("hidden");
        musicPlayer.classList.remove("hidden");

        window.scrollTo(0, 0);

        celebrateBirthday();
        startBalloons();

        playMusic();

    }, 900);

});


// =================================
// BIRTHDAY CONFETTI
// =================================

function celebrateBirthday() {

    const container = document.getElementById("confetti-container");

    const decorations = [
        "🎉", "✨", "🎀", "💕", "⭐", "🎊"
    ];

    for (let i = 0; i < 65; i++) {

        setTimeout(() => {

            const item = document.createElement("span");

            item.className = "confetti-piece";

            item.textContent =
                decorations[Math.floor(Math.random() * decorations.length)];

            item.style.left = Math.random() * 100 + "vw";

            item.style.fontSize =
                (Math.random() * 20 + 12) + "px";

            item.style.animationDuration =
                (Math.random() * 3 + 3) + "s";

            container.appendChild(item);

            setTimeout(() => item.remove(), 6500);

        }, i * 35);
    }
}


// =================================
// FLOATING BALLOONS
// =================================

let balloonInterval;

function startBalloons() {

    const container = document.getElementById("balloon-container");

    const balloons = [
        "🎈", "🎈", "🎀", "💕", "🎈"
    ];

    if (balloonInterval) {
        clearInterval(balloonInterval);
    }

    balloonInterval = setInterval(() => {

        const balloon = document.createElement("div");

        balloon.className = "balloon";

        balloon.textContent =
            balloons[Math.floor(Math.random() * balloons.length)];

        balloon.style.left = Math.random() * 100 + "vw";

        balloon.style.fontSize =
            (Math.random() * 25 + 25) + "px";

        const duration = Math.random() * 5 + 8;

        balloon.style.animationDuration = duration + "s";

        container.appendChild(balloon);

        setTimeout(() => balloon.remove(), duration * 1000);

    }, 1200);
}


// =================================
// MAKE A WISH
// =================================

const wishBtn = document.getElementById("wishBtn");
const wishMessage = document.getElementById("wishMessage");

wishBtn.addEventListener("click", () => {

    wishMessage.textContent =
        "♡ May every beautiful wish come true, Yasmeen! ♡";

    wishBtn.textContent = "Wish sent! ✨";

    celebrateBirthday();

});


// =================================
// CELEBRATE AGAIN
// =================================

document.getElementById("againBtn").addEventListener("click", () => {

    celebrateBirthday();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =================================
// SCROLL REVEAL
// =================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll("section:not(.hero)").forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(35px)";
    section.style.transition = "opacity 1s ease, transform 1s ease";

    observer.observe(section);

});

const revealStyle = document.createElement("style");

revealStyle.textContent = `
section.visible {
    opacity: 1 !important;
    transform: translateY(0) !important;
}
`;

document.head.appendChild(revealStyle);
