const consumptionInput = document.getElementById("consumption");
const fuelInput = document.getElementById("fuel");
const distanceInput = document.getElementById("distance");
const calculateButton = document.getElementById("calculate");
const clearButton = document.getElementById("reset");
const toast = document.getElementById("toast");
const themeButton = document.getElementById("theme-toggle");
const result = document.getElementById("result");
const carBtn = document.getElementById("carBtn");
const modal = document.getElementById("carModal");
const closeBtn = document.getElementById("closeModal");
const sidebarMenu = document.getElementById("sidebarMenu");
const burgerBtn = document.getElementById("burger-btn")
const closes = document.getElementById("close");

closes.addEventListener('click', () => {
    sidebarMenu.style.display = 'none'
})

burgerBtn.addEventListener('click', () => {
    sidebarMenu.style.display = 'block';
});


document.addEventListener('click', (event) => {
    if(!burgerBtn.contains(event.target) && !sidebarMenu.contains(event.target)) {
        sidebarMenu.classList.remove('open');
    }
});

themeButton.addEventListener("click", function (){
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.innerHTML = '<img src="images/sun.svg" alt="sun">';
    }
    else {
        themeButton.innerHTML = '<img src="images/moon.svg" alt="moon">';
    }
});

function showToast(text) {
    toast.textContent = text;
    toast.classList.add("show");
    setTimeout(function () {
toast.classList.remove("show");
    }, 2500);
}

calculateButton.addEventListener("click", function (){

    if (
        consumptionInput.value === "" ||
        fuelInput.value === "" ||
        distanceInput.value === ""
    ) {
        showToast("Заповніть усі поля!");
        return;
    }


    const consumption = Number(consumptionInput.value);
    const fuel = Number(fuelInput.value);
    const distance = Number(distanceInput.value);
    const fuelUsed = (consumption * distance) / 100;
    const result = document.getElementById("result");

    if (fuelUsed > fuel) {
        showToast("☹️ У баку недостатньо пального для цієї поїздки.");
        return;
    }

    if (consumption <= 0 || fuel <= 0 || distance <=0) {
        showToast("Усі значення повинні бути більшими за 0.");
        return;
    }

// Анімація витрати палива
    function animateResult(targetValue) {
        let current = 0;

        const interval = setInterval(() => {
            current += targetValue / 40;

            if(current >= targetValue) {
                current = targetValue;
                clearInterval(interval);
            }
            result.textContent = `Ви витратите ${current.toFixed(1)} л. палива`;   
        }, 20);
    }
    animateResult(fuelUsed)
});

clearButton.addEventListener("click",
function (){
    consumptionInput.value = "";
    fuelInput.value = "";
    distanceInput.value = "";
    result.textContent = "";
});

// Сніжинки

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("snowflakes");
    if (!container) return;

    const isMobile = window.innerWidth <= 480;
    const count = isMobile ? 22 : 45; // менше сніжинок на телефонах
    const symbols = ["❄", "•", "❅"];

    for (let i = 0; i < count; i++) {
        const flake = document.createElement("span");
        flake.className = "snowflake";
        flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        const size = isMobile
            ? 10 + Math.random() * 8
            : 12 + Math.random() * 14;
        const left = Math.random() * 100; // відсотки по ширині екрана
        const duration = 7 + Math.random() * 8; // 7-15 секунд на падіння
        const delay = -(Math.random() * duration); // сніг йде одразу при завантаженні
        const sway = (Math.random() * 40 - 20).toFixed(1) + "px";

        flake.style.left = `${left}%`;
        flake.style.fontSize = `${size}px`;
        flake.style.animationDuration = `${duration}s`;
        flake.style.animationDelay = `${delay}s`;
        flake.style.setProperty("--sway", sway);

        container.appendChild(flake);
    }
});

// Вимикач снігу

const snowButton = document.getElementById("snow-toggle");
const snowContainer = document.getElementById("snowflakes");

function setSnow(on) {
    snowContainer.style.display = on ? "" : "none";
    snowButton.style.opacity = on ? "1" : "0.4";
    snowButton.title = on ? "Вимкнути сніг" : "Увімкнути сніг";
    snowButton.setAttribute("aria-label", snowButton.title);
    try { localStorage.setItem("snow", on ? "on" : "off"); } catch (e) {}
}

let snowOn = true;
try { snowOn = localStorage.getItem("snow") !== "off"; } catch (e) {}
setSnow(snowOn);

snowButton.addEventListener("click", () => {
    snowOn = !snowOn;
    setSnow(snowOn);
});