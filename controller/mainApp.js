import StandardController from "./standardCalController.js";
import EquationController from "./equationCalController.js";
import InequationController from "./inequationCalController.js";
import ScientificController from "./scientificCalController.js";

const standardMode = new StandardController();
standardMode.init();

const equationMode = new EquationController();
equationMode.init();

const inequationMode = new InequationController();
inequationMode.init();

const scientiMode = new ScientificController();
scientiMode.init();

const menuBtn = document.getElementById('menuMode');
const sidebar = document.getElementById('sideBar');
const overlay1 = document.getElementById('overlay1');

const menuFunction = document.getElementById('menuEquation');
const sidebar2 = document.getElementById('sideBar2');
const overlay2 = document.getElementById('overlay2');

const menuInequation = document.getElementById('menuInequation');
const sidebar3 = document.getElementById('sideBar3');
const overlay3 = document.getElementById('overlay3');


const modeTitle = document.querySelector('.mode_title');
const standMode = document.getElementById('menu_standard');
const scienMode = document.getElementById('menu_scientific');
const equaMode = document.getElementById('menu_equation');
const inequaMode = document.getElementById('menu_inequation');
const desMode = document.getElementById('menu_desmos');
const standScreen = document.getElementById('standard_mode');
const equationScreen = document.getElementById('equation_solving');
const scientiScreen = document.getElementById('scientific_solving');
const inequationScreen = document.getElementById('inequation_solving');
const desmosScreen = document.getElementById('desmos_solving');
const historyPanel = document.getElementById('historyPanel');

/**
 * Event listeners for opening and closing sidebars.
 */
menuBtn.addEventListener('click', () => {
    sidebar.classList.add('open');
    overlay1.classList.add('active');
});


overlay1.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay1.classList.remove('active');
});

menuFunction.addEventListener("click", () => {
    sidebar2.classList.add('open');
    overlay2.classList.add('active');
});

overlay2.addEventListener("click", () => {
    sidebar2.classList.remove('open');
    overlay2.classList.remove('active');
});

menuInequation.addEventListener("click", () => {
    sidebar3.classList.add('open');
    overlay3.classList.add('active');
});

overlay3.addEventListener("click", () => {
    sidebar3.classList.remove('open');
    overlay3.classList.remove('active');
});

/**
 * Switch the mode of the calculator.
 * @param {HTMLElement} switchedMode 
 * @param {string} newTitle 
 * @param {HTMLElement} activeMode 
 */
function switchMode(switchedMode, newTitle, activeMode) {
    //Hide all screens.
    standScreen.classList.add('hidden');
    equationScreen.classList.add('hidden');
    scientiScreen.classList.add('hidden');
    inequationScreen.classList.add('hidden');
    desmosScreen.classList.add('hidden');

    //Show the mode selected.
    switchedMode.classList.remove('hidden');

    //For 2 specific modes (standard Mode and Scientific Mode), show the history panel.
    if(switchedMode == standScreen || switchedMode == scientiScreen) {
        historyPanel.classList.remove('hidden');
    }

    else {
        historyPanel.classList.add('hidden');
    }
    

    //Update the mode title.
    modeTitle.innerText = newTitle;

    //Update the sidebar with new active mode.
    document.querySelectorAll('.mode_list li').forEach(mode => {
        mode.classList.remove('active')
    });
    activeMode.classList.add('active');
};

//Mode selection.
standMode.addEventListener("click", () => {
    switchMode(standScreen, "Standard", standMode);
});


equaMode.addEventListener("click", () => {
    switchMode(equationScreen, "Equation Solving", equaMode);
});

inequaMode.addEventListener("click", () => {
    switchMode(inequationScreen, "Inequation Solving", inequaMode);
});

scienMode.addEventListener("click", () => {
    switchMode(scientiScreen, "Scientific", scienMode);
});


//Initialize the Desmos API for Graphing.
const desCal = document.getElementById('calculator5');
const cal5 = Desmos.GraphingCalculator(desCal, {
    keypad: true,
    expressions: true,
});

desMode.addEventListener("click", () => {
    switchMode(desmosScreen, "Desmos", desMode);

    setTimeout(() => {
        cal5.resize();
    }, 10);
});