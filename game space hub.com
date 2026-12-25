<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SPACE TURBO MODE | Gaming Hub</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: #050b18;
    color: white;
    font-family: Arial, sans-serif;
}

/* NAVBAR */
nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 22px 7%;
    background: #081529;
    border-bottom: 1px solid #174c80;
    position: sticky;
    top: 0;
    z-index: 10;
}

.logo {
    font-size: 24px;
    font-weight: bold;
    color: #26baff;
    text-shadow: 0 0 15px #008cff;
}

nav a {
    color: #c5ddff;
    text-decoration: none;
    margin-left: 22px;
}

nav a:hover {
    color: #20cfff;
}

/* HERO */
.hero {
    padding: 90px 8%;
    min-height: 400px;
    background:
    linear-gradient(90deg, #06142b, #092b50, #06142b);
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 30px;
}

.hero h1 {
    font-size: clamp(38px, 6vw, 65px);
    color: #42c8ff;
    text-shadow: 0 0 20px #008cff;
}

.hero p {
    color: #b5cce9;
    margin: 20px 0;
    line-height: 1.7;
    max-width: 500px;
}

.hero-icon {
    font-size: 130px;
    filter: drop-shadow(0 0 25px #008cff);
}

.btn {
    padding: 13px 25px;
    border: none;
    border-radius: 6px;
    background: linear-gradient(90deg,#087cff,#00cfff);
    color: white;
    font-weight: bold;
    cursor: pointer;
    text-decoration: none;
}

/* SECTION */
section {
    padding: 55px 7%;
}

.heading {
    font-size: 29px;
    color: #39bfff;
    margin-bottom: 30px;
}

/* DASHBOARD */
.dashboard {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(180px,1fr));
    gap: 20px;
}

.stat {
    background: #0c1c35;
    border: 1px solid #14558d;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 0 12px #061c3b;
}

.stat h3 {
    color: #9bb9d9;
    font-size: 15px;
}

.stat h1 {
    color: #32c6ff;
    font-size: 35px;
    margin-top: 12px;
}

.stat p {
    color: #799bbf;
    margin-top: 8px;
    font-size: 12px;
}

/* FPS TEST */
.fps-box {
    background: #0c1c35;
    border: 1px solid #1683c8;
    padding: 25px;
    border-radius: 12px;
    text-align: center;
}

#fps {
    font-size: 55px;
    color: #00d5ff;
    margin: 20px;
}

canvas {
    width: 100%;
    max-width: 700px;
    height: 130px;
    background: #020817;
    border: 1px solid #174c80;
    border-radius: 8px;
    margin: 15px auto;
    display: block;
}

/* GAME CARDS */
.search {
    padding: 14px;
    width: 100%;
    max-width: 400px;
    background: #0c1c35;
    border: 1px solid #1683c8;
    border-radius: 7px;
    color: white;
    margin-bottom: 30px;
}

.games {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(240px,1fr));
    gap: 22px;
}

.game-card {
    background: #0c1c35;
    border: 1px solid #164d80;
    border-radius: 12px;
    overflow: hidden;
    transition: 0.3s;
}

.game-card:hover {
    transform: translateY(-7px);
    box-shadow: 0 0 22px #087bff;
}

.game-img {
    height: 155px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 65px;
    background: linear-gradient(135deg,#102f58,#071124);
}

.game-info {
    padding: 20px;
}

.game-info h3 {
    color: #43caff;
    margin-bottom: 10px;
}

.game-info p {
    color: #a9bed9;
    line-height: 1.5;
    font-size: 14px;
    min-height: 65px;
}

.tag {
    display: inline-block;
    color: #4acbff;
    background: #102e4d;
    padding: 6px 10px;
    border-radius: 5px;
    font-size: 12px;
    margin: 12px 0;
}

/* FOOTER */
footer {
    background: #081529;
    text-align: center;
    padding: 30px;
    color: #789bbd;
    border-top: 1px solid #164d80;
}

@media(max-width:650px) {
    nav {
        flex-direction: column;
        gap: 20px;
    }

    nav a {
        margin: 0 7px;
        font-size: 13px;
    }

    .hero {
        text-align: center;
        justify-content: center;
    }

    .hero-icon {
        font-size: 90px;
    }
}
</style>
</head>

<body>

<!-- NAVBAR -->
<nav>
    <div class="logo">🚀 SPACE HUB</div>

    <div>
        <a href="#home">Home</a>
        <a href="#performance">FPS Test</a>
        <a href="#games">Games</a>
    </div>
</nav>

<!-- HERO -->
<div class="hero" id="home">
    <div>
        <h1>LEVEL UP<br>YOUR GAMING</h1>

        <p>
            Welcome to Space Turbo Mode.
            Explore popular games, discover new adventures
            and check your browser gaming performance
            with our FPS benchmark.
        </p>

        <a href="#games" class="btn">EXPLORE GAMES</a>
    </div>

    <div class="hero-icon">🎮</div>
</div>

<!-- PERFORMANCE DASHBOARD -->
<section id="performance">

    <h2 class="heading">⚡ GAMING PERFORMANCE</h2>

    <div class="dashboard">

        <div class="stat">
            <h3>LIVE FPS</h3>
            <h1 id="liveFPS">--</h1>
            <p>Browser animation FPS</p>
        </div>

        <div class="stat">
            <h3>CPU STATUS</h3>
            <h1>READY</h1>
            <p>Hardware reading unavailable</p>
        </div>

        <div class="stat">
            <h3>GPU STATUS</h3>
            <h1>WEBGL</h1>
            <p id="gpuStatus">Checking browser support</p>
        </div>

        <div class="stat">
            <h3>RAM STATUS</h3>
            <h1>--</h1>
            <p>Hardware reading unavailable</p>
        </div>

    </div>

</section>

<!-- FPS BENCHMARK -->
<section>
    <h2 class="heading">🚀 TURBO FPS BENCHMARK</h2>

    <div class="fps-box">

        <h3>Browser Performance Test</h3>

        <div id="fps">0 FPS</div>

        <canvas id="fpsCanvas"></canvas>

        <button class="btn" onclick="startFPS()">
            START FPS TEST
        </button>

        <button class="btn" onclick="stopFPS()">
            STOP TEST
        </button>

        <p style="color:#9ab9dc;margin-top:20px">
            This test measures browser animation FPS,
            not FPS inside Free Fire or PUBG.
        </p>

    </div>
</section>

<!-- POPULAR GAMES -->
<section id="games">

    <h2 class="heading">🎮 POPULAR GAMES</h2>

    <input
        type="text"
        id="search"
        class="search"
        placeholder="Search your favourite game..."
        oninput="searchGames()"
    >

    <div class="games" id="gameList">

        <div class="game-card">
            <div class="game-img">🔥</div>
            <div class="game-info">
                <h3>Free Fire MAX</h3>
                <p>
                    A fast-paced battle royale game.
                    Players compete to survive and become
                    the last player standing.
                </p>
                <span class="tag">Battle Royale</span>
                <p>Platform: Android / iOS</p>
            </div>
        </div>

        <div class="game-card">
            <div class="game-img">🎯</div>
            <div class="game-info">
                <h3>BGMI / PUBG</h3>
                <p>
                    An exciting multiplayer battle royale
                    experience with maps, weapons,
                    vehicles and team battles.
                </p>
                <span class="tag">Battle Royale</span>
                <p>Platform: Mobile / PC</p>
            </div>
        </div>

        <div class="game-card">
            <div class="game-img">🚗</div>
            <div class="game-info">
                <h3>GTA V</h3>
                <p>
                    Explore a huge open world, complete
                    missions, drive vehicles and experience
                    an action-packed adventure.
                </p>
                <span class="tag">Open World</span>
                <p>Platform: PC / Console</p>
            </div>
        </div>

        <div class="game-card">
            <div class="game-img">⚔️</div>
            <div class="game-info">
                <h3>Valorant</h3>
                <p>
                    A tactical 5v5 shooter where teamwork,
                    strategy and character abilities
                    are important.
                </p>
                <span class="tag">FPS Shooter</span>
                <p>Platform: PC</p>
            </div>
        </div>

        <div class="game-card">
            <div class="game-img">⛏️</div>
            <div class="game-info">
                <h3>Minecraft</h3>
                <p>
                    Build amazing structures, explore
                    different worlds, collect resources
                    and enjoy creative survival gameplay.
                </p>
                <span class="tag">Sandbox</span>
                <p>Platform: PC / Mobile / Console</p>
            </div>
        </div>

        <div class="game-card">
            <div class="game-img">🏎️</div>
            <div class="game-info">
                <h3>Forza Horizon 5</h3>
                <p>
                    Enjoy open-world racing, beautiful
                    environments and exciting cars
                    in a racing adventure.
                </p>
                <span class="tag">Racing</span>
                <p>Platform: PC / Xbox</p>
            </div>
        </div>

        <div class="game-card">
            <div class="game-img">🛡️</div>
            <div class="game-info">
                <h3>Call of Duty</h3>
                <p>
                    Experience action-packed shooting,
                    multiplayer battles and competitive
                    gameplay across different modes.
                </p>
                <span class="tag">Action Shooter</span>
                <p>Platform: PC / Mobile / Console</p>
            </div>
        </div>

        <div class="game-card">
            <div class="game-img">🌌</div>
            <div class="game-info">
                <h3>Genshin Impact</h3>
                <p>
                    Explore a fantasy open world,
                    discover characters and enjoy
                    exciting elemental battles.
                </p>
                <span class="tag">Adventure RPG</span>
                <p>Platform: PC / Mobile / Console</p>
            </div>
        </div>

    </div>
</section>

<footer>
    <h3 style="color:#32bfff">SPACE TURBO MODE</h3>
    <p>Explore Games. Test Performance. Play Beyond Limits.</p>
    <p style="margin-top:10px">© 2026 Space Turbo Mode</p>
</footer>

<script>

// GAME SEARCH
function searchGames() {

    let input = document
        .getElementById("search")
        .value.toLowerCase();

    let cards = document.querySelectorAll(".game-card");

    cards.forEach(card => {

        let name = card.innerText.toLowerCase();

        card.style.display =
            name.includes(input) ? "block" : "none";

    });
}

// FPS TEST
let running = false;
let frameCount = 0;
let lastTime = 0;
let animationId;
let displayedFPS = 0;

const fpsCanvas = document.getElementById("fpsCanvas");
const ctx = fpsCanvas.getContext("2d");

function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;
    fpsCanvas.width = fpsCanvas.clientWidth * ratio;
    fpsCanvas.height = 130 * ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function startFPS() {

    if(running) return;

    running = true;
    frameCount = 0;
    lastTime = performance.now();

    animateFPS();

}

function stopFPS() {

    running = false;
    cancelAnimationFrame(animationId);

}

function animateFPS(time) {

    if(!running) return;

    frameCount++;

    if(time - lastTime >= 1000) {

        displayedFPS = Math.round(
            frameCount * 1000 / (time-lastTime)
        );

        document.getElementById("fps").innerText =
            displayedFPS + " FPS";

        document.getElementById("liveFPS").innerText =
            displayedFPS;

        frameCount = 0;
        lastTime = time;

    }

    ctx.clearRect(
        0,0,
        fpsCanvas.clientWidth,130
    );

    ctx.strokeStyle = "#00cfff";
    ctx.lineWidth = 3;
    ctx.beginPath();

    for(let i=0;i<fpsCanvas.clientWidth;i++) {

        let y = 65 + Math.sin(
            (i + time * 0.1) * 0.04
        ) * 30;

        if(i===0) ctx.moveTo(i,y);
        else ctx.lineTo(i,y);

    }

    ctx.stroke();

    animationId = requestAnimationFrame(animateFPS);

}

// GPU SUPPORT CHECK
const gpu = document.createElement("canvas");

const gl = gpu.getContext("webgl");

document.getElementById("gpuStatus").innerText =
    gl ? "WebGL Supported" : "Not Supported";

</script>

</body>
</html>
