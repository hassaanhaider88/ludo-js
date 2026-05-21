import { Ludo } from './ludo/Ludo.js';

const ludo = new Ludo();

const WelComeScreen = document.getElementById("WelComeScreen");
const LoduBody = document.getElementById("LoduBody");
const StartGameBtn = document.getElementById("StartGameBtn");

StartGameBtn.addEventListener("click", () => {
    WelComeScreen.style.display = "none";
    LoduBody.style.display = "block"
})