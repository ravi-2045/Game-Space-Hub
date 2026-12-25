// ========================================
// SPACE TURBO MODE - GWEN.JS
// Gaming Website JavaScript
// ========================================

// 1. GAME DATABASE

const games = [

{
name:"Free Fire MAX",
category:"Battle Royale",
platform:"Android / iOS",
logo:"https://commons.wikimedia.org/wiki/Special:FilePath/Freefirelogo.png",
icon:"bi-fire",
description:"Free Fire MAX is a fast-paced mobile battle royale game. Players enter survival matches, choose characters with special abilities, collect equipment and compete to be the last player or team standing.",
features:["Fast multiplayer matches","Character abilities","Squad and solo modes","Different maps and events"],
link:"https://ff.garena.com/"
},

{
name:"PUBG Mobile",
category:"Battle Royale",
platform:"Android / iOS",
logo:"https://commons.wikimedia.org/wiki/Special:FilePath/PUBG_Mobile_simple_logo_black.svg",
icon:"bi-crosshair",
description:"PUBG Mobile is an online battle royale game where players explore large maps, collect supplies, use vehicles and work alone or in teams to survive.",
features:["Large maps","Solo, duo and squad","Vehicles and equipment","Competitive modes"],
link:"https://www.pubgmobile.com/"
},

{
name:"BGMI",
category:"Battle Royale",
platform:"Android / iOS",
logo:"https://commons.wikimedia.org/wiki/Special:FilePath/Battlegrounds_Mobile_India,_BGMI_LOGO_white_-_1082x360.png",
icon:"bi-trophy",
description:"Battlegrounds Mobile India is a multiplayer battle royale game for the Indian market. It includes team-based matches, different maps, custom rooms and competitive events.",
features:["Multiple maps","Team matches","Ranked gameplay","Events and rewards"],
link:"https://www.battlegroundsmobileindia.com/"
},

{
name:"Fortnite",
category:"Battle Royale",
platform:"PC / Console",
logo:"https://cdn.simpleicons.org/fortnite/ffffff",
icon:"bi-controller",
description:"Fortnite is an online game with battle royale and creative experiences. Players explore changing islands, collect items, compete with others and enjoy community-created modes.",
features:["Battle Royale","Creative mode","In-game events","Cross-platform play"],
link:"https://www.fortnite.com/"
},

{
name:"PUBG: BATTLEGROUNDS",
category:"Battle Royale",
platform:"PC / PlayStation / Xbox",
logo:"https://cdn.simpleicons.org/pubg/ffffff",
icon:"bi-crosshair2",
description:"PUBG: BATTLEGROUNDS is a PC and console battle royale game. It focuses on survival, map exploration, equipment collection and tactical team play.",
features:["Survival matches","Different maps","Solo and team play","Competitive modes"],
link:"https://www.pubg.com/"
},

{
name:"Call of Duty: Mobile",
category:"Battle Royale",
platform:"Android / iOS",
logo:"https://cdn.simpleicons.org/callofduty/ffffff",
icon:"bi-bullseye",
description:"Call of Duty: Mobile is a mobile action shooter with multiplayer matches and a battle royale mode. It features maps, operators and several ways to play.",
features:["Multiplayer modes","Battle royale mode","Customizable loadouts","Seasonal content"],
link:"https://www.callofduty.com/mobile"
},

{
name:"Minecraft",
category:"Sandbox",
platform:"PC / Mobile / Console",
logo:"https://cdn.simpleicons.org/minecraft/ffffff",
icon:"bi-boxes",
description:"Minecraft is a sandbox game where players gather resources, build structures and explore block-based worlds. Creative mode focuses on building, while Survival mode adds exploration and challenges.",
features:["Creative mode","Survival mode","Building and crafting","Multiplayer worlds"],
link:"https://www.minecraft.net/"
},

{
name:"Grand Theft Auto V",
category:"Action",
platform:"PC / PlayStation / Xbox",
logo:"https://cdn.simpleicons.org/rockstargames/ffffff",
icon:"bi-car-front",
description:"Grand Theft Auto V is an open-world action adventure set in Los Santos. Players follow a story involving three characters, explore the city, drive vehicles and access online experiences.",
features:["Open-world exploration","Story missions","Vehicles and activities","GTA Online"],
link:"https://www.rockstargames.com/gta-v"
},

{
name:"VALORANT",
category:"Action",
platform:"PC",
logo:"https://cdn.simpleicons.org/valorant/ffffff",
icon:"bi-crosshair",
description:"VALORANT is a tactical 5-versus-5 team shooter. Players choose agents with different abilities and work together using communication, strategy and precise gameplay.",
features:["5v5 matches","Unique agents","Competitive ranking","Team strategy"],
link:"https://playvalorant.com/"
},

{
name:"Genshin Impact",
category:"Adventure",
platform:"PC / Mobile / PlayStation",
logo:"https://cdn.simpleicons.org/genshinimpact/ffffff",
icon:"bi-stars",
description:"Genshin Impact is an open-world action role-playing game set in the fantasy world of Teyvat. Players explore regions, meet characters, complete quests and use elemental abilities.",
features:["Open-world exploration","Elemental combat","Story quests","Character collection"],
link:"https://genshin.hoyoverse.com/"
},

{
name:"Forza Horizon 5",
category:"Racing",
platform:"PC / Xbox / PlayStation",
logo:"https://cdn.simpleicons.org/forza/ffffff",
icon:"bi-speedometer2",
description:"Forza Horizon 5 is an open-world racing game set in a detailed version of Mexico. Players collect cars, take part in racing events and explore varied landscapes.",
features:["Open-world driving","Car collection","Racing events","Car customization"],
link:"https://forza.net/"
},

{
name:"Rocket League",
category:"Sports",
platform:"PC / PlayStation / Xbox",
logo:"https://cdn.simpleicons.org/rocket/ffffff",
icon:"bi-trophy",
description:"Rocket League combines football-style matches with rocket-powered cars. Players drive, jump and boost to hit a large ball into the opponent's goal.",
features:["Car-based football","Online team matches","Vehicle customization","Competitive playlists"],
link:"https://www.rocketleague.com/"
},

{
name:"Roblox",
category:"Sandbox",
platform:"PC / Mobile / Console",
logo:"https://cdn.simpleicons.org/roblox/ffffff",
icon:"bi-joystick",
description:"Roblox is an online platform containing many user-created games and experiences. Players explore different worlds, play with friends and create their own experiences.",
features:["User-created games","Multiplayer play","Avatar customization","Creation tools"],
link:"https://www.roblox.com/"
},

{
name:"EA SPORTS FC",
category:"Sports",
platform:"PC / PlayStation / Xbox / Mobile",
logo:"https://cdn.simpleicons.org/ea/ffffff",
icon:"bi-dribbble",
description:"EA SPORTS FC is a football video game series featuring clubs, players, leagues and football competitions. Features vary by edition and platform.",
features:["Football matches","Team selection","Career modes","Online competitions"],
link:"https://www.ea.com/games/ea-sports-fc"
},

{
name:"Counter-Strike 2",
category:"Action",
platform:"PC",
logo:"https://cdn.simpleicons.org/counterstrike/ffffff",
icon:"bi-crosshair2",
description:"Counter-Strike 2 is a competitive tactical team shooter. Teams play objective-based rounds that reward communication, planning and coordinated teamwork.",
features:["Objective-based rounds","Competitive matchmaking","Team coordination","Tactical gameplay"],
link:"https://www.counter-strike.net/cs2"
}

];


// 2. CATEGORY SELECTION

let selectedCategory = "All";


// 3. DISPLAY GAMES

function renderGames() {

const list = document.getElementById("gameList");

const search = document.getElementById("search")
.value.trim().toLowerCase();

const sort = document.getElementById("sort").value;

let filtered = games.filter(game => {

const categoryMatch =
selectedCategory === "All" ||
game.category === selectedCategory;

const searchMatch =
[game.name, game.category, game.platform]
.join(" ")
.toLowerCase()
.includes(search);

return categoryMatch && searchMatch;

});

// SORT GAMES

if(sort === "az") {
filtered.sort((a,b) => a.name.localeCompare(b.name));
}

if(sort === "za") {
filtered.sort((a,b) => b.name.localeCompare(a.name));
}

list.innerHTML = "";

// NO RESULTS

if(filtered.length === 0) {

list.innerHTML = `
<div class="col-12 text-center py-5">
<i class="bi bi-search fs-1 text-info"></i>
<h4 class="mt-3">No games found!</h4>
<p class="text-secondary">Try another search.</p>
</div>`;

return;

}

// GAME CARDS

filtered.forEach(game => {

const index = games.indexOf(game);

list.insertAdjacentHTML("beforeend", `

<div class="col-12 col-sm-6 col-lg-4">

<div class="game-card">

<div class="game-logo">

<img
src="${game.logo}"
alt="${game.name} logo"
loading="lazy"
onerror="this.style.display='none';
this.nextElementSibling.style.display='block';">

<i class="bi ${game.icon}"
style="display:none"></i>

</div>

<div class="card-body">

<h5 class="game-name">${game.name}</h5>

<p>${game.description}</p>

<span class="game-tag">
${game.category}
</span>

<p class="mt-3">
<i class="bi bi-laptop"></i>
${game.platform}
</p>

<button
class="btn turbo-btn w-100"
onclick="showDetails(${index})">

VIEW GAME DETAILS
<i class="bi bi-arrow-right"></i>

</button>

<a
class="btn btn-outline-info w-100 mt-2"
href="${game.link}"
target="_blank"
rel="noopener noreferrer">

OFFICIAL WEBSITE
<i class="bi bi-box-arrow-up-right"></i>

</a>

</div>
</div>
</div>

`);

});

}


// 4. CATEGORY FILTER

function setCategory(category, button) {

selectedCategory = category;

document.querySelectorAll(".filter-btn")
.forEach(btn => {
btn.classList.remove("active");
});

button.classList.add("active");

renderGames();

}


// 5. GAME DETAILS POPUP

function showDetails(index) {

const game = games[index];

document.getElementById("modalTitle")
.textContent = game.name;

document.getElementById("modalDescription")
.textContent = game.description;

document.getElementById("modalGenre")
.textContent = game.category;

document.getElementById("modalPlatform")
.textContent = game.platform;

document.getElementById("modalLink").href =
game.link;

document.getElementById("modalIcon").innerHTML = `
<i class="bi ${game.icon} text-info"
style="font-size:60px"></i>`;

const features =
document.getElementById("modalFeatures");

features.replaceChildren();

game.features.forEach(feature => {

const li = document.createElement("li");

li.textContent = feature;

features.appendChild(li);

});

bootstrap.Modal.getOrCreateInstance(
document.getElementById("gameModal")
).show();

}


// 6. TURBO MODE

function toggleTurbo() {

document.body.classList.toggle("turbo-on");

const active =
document.body.classList.contains("turbo-on");

document.getElementById("turboStatus")
.textContent = active
? "● TURBO ON"
: "● TURBO OFF";

document.getElementById("turboStatus")
.style.color = active
? "#00eaff"
: "#ffb64d";

document.getElementById("turboButton")
.textContent = active
? "DEACTIVATE TURBO"
: "ACTIVATE TURBO";

}


// 7. DEVICE INFORMATION

document.getElementById("cpu").textContent =
navigator.hardwareConcurrency || "N/A";

document.getElementById("ram").textContent =
navigator.deviceMemory
? navigator.deviceMemory + " GB"
: "N/A";

const glCanvas = document.createElement("canvas");

const gl =
glCanvas.getContext("webgl") ||
glCanvas.getContext("experimental-webgl");

document.getElementById("gpu").textContent =
gl ? "READY" : "N/A";


// 8. FPS BENCHMARK

let running = false;

let frameCount = 0;

let lastTime = 0;

let animationId = 0;

const canvas = document.getElementById("fpsCanvas");

const ctx = canvas.getContext("2d");


// RESIZE CANVAS

function resizeCanvas() {

const ratio = window.devicePixelRatio || 1;

canvas.width = Math.max(1, canvas.clientWidth) * ratio;

canvas.height = 140 * ratio;

ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// START FPS

function startFPS() {

if(running) return;

running = true;

frameCount = 0;

lastTime = 0;

document.getElementById("fps")
.textContent = "TESTING...";

animationId = requestAnimationFrame(animate);

}


// STOP FPS

function stopFPS() {

running = false;

cancelAnimationFrame(animationId);

document.getElementById("fps")
.textContent = "STOPPED";

}


// ANIMATION FUNCTION

function animate(time) {

if(!running) return;

frameCount++;

if(lastTime === 0) {
lastTime = time;
}

if(time - lastTime >= 1000) {

const currentFPS = Math.round(
frameCount * 1000 / (time - lastTime)
);

document.getElementById("fps")
.textContent = currentFPS + " FPS";

document.getElementById("liveFPS")
.textContent = currentFPS;

frameCount = 0;

lastTime = time;

}

// DRAW FPS GRAPH

const width = canvas.clientWidth;

ctx.clearRect(0, 0, width, 140);

ctx.beginPath();

ctx.strokeStyle = "#00d5ff";

ctx.lineWidth = 3;

for(let x = 0; x < width; x++) {

const y = 70 + Math.sin(
(x + time * 0.1) * 0.04
) * 30;

if(x === 0) {
ctx.moveTo(x, y);
} else {
ctx.lineTo(x, y);
}

}

ctx.stroke();

animationId = requestAnimationFrame(animate);

}


// 9. INITIALIZE GAME LIBRARY

renderGames();

// ========================================
// END OF GWEN.JS
// ========================================