import EquationCal from "../logic/EquationCal.js";

export default class EquationController {
    /**
     * constructor of the main elements.
     */
    constructor() {
        this.inputScreen = document.querySelector("#inputScreen");
        this.outputScreen = document.querySelector("#outputScreen");
        this.equation_list = document.querySelectorAll(".equation_list li");
        this.pi_button = document.querySelector(".pi_button2");
        this.basic_button = document.querySelectorAll(".basic_button2");
        this.delAll_button = document.querySelector(".delAll_button2");
        this.delEach_button = document.querySelector(".delEach_button2");
        this.function_button = document.querySelectorAll(".function_button2");
        this.exponential_button = document.querySelector(".exponential_button2");
        this.log_button = document.querySelector(".logarithm_button2");
        this.operator_button = document.querySelectorAll(".operator_button2");
        this.decimal_button = document.querySelector(".decimal_button2");
        this.result_button = document.querySelector(".result_button2");
        this.e_button = document.querySelector(".e_button2");
        this.cal = new EquationCal();
        this.currentMode = "";
    }

    /**
     * Insert basic buttons' values into the currently active slot.
     * @param {string} input 
     */
    inserBasicInput(input) {
        const activeSlot = document.querySelector(".eq_slot.active");
        if(activeSlot.innerText == '0') {
            activeSlot.innerText = input;
        }
        else {
            activeSlot.innerText += input;
        }
    }

    /**
     * Apply a funtion input to the value in the active slot. 
     * @param {string} operator 
     */
    insertFunctionInput(operator) {
        const activeSlot = document.querySelector(".eq_slot.active");
        let currentNum = parseFloat(activeSlot.innerText);
        let result = currentNum;
        switch (operator) {
            case "!":
                if (currentNum < 0 || !Number.isInteger(currentNum)) {
                    result = "Error";
                } 
                else if (currentNum === 0) {
                    result = 1;
                } 
                else {
                    result = 1;
                    for (let i = 1; i <= currentNum; i++) {
                        result *= i;
                    }
                }
                break;
            case "x2":
                result = Math.pow(currentNum, 2);
                break;
            case "2√x":
                if(currentNum < 0) {
                    result = "Error";
                }
                result = Math.sqrt(currentNum);
                break;
            case "|x|":
                result = Math.abs(currentNum);
                break;
            case "1/x":
                if(currentNum == 0) {
                    result = "Error";
                }
                result = 1/currentNum;
                break;
            case "+/-":
                result = currentNum * (-1);
                break;
        }
        
        if(typeof result == "number") {
            activeSlot.innerText = result.toFixed(4).toString();
        }
        else {
            activeSlot.innerText = result;
        }
    }

    /**
     * Load the value of PI to the active slot.
     */
    insertPiInput() {
        const activeSlot = document.querySelector(".eq_slot.active");
        if(activeSlot.innerText == '0') {
            activeSlot.innerText = Math.PI.toString();
        }
        else {
            activeSlot.innerText += Math.PI.toString();
        }
    }

    /**
     * Load the value of E constant to the active slot.
     */
    insertEInput() {
        const activeSlot = document.querySelector(".eq_slot.active");
        if(activeSlot.innerText == '0') {
            activeSlot.innerText = Math.E.toString();
        }
        else {
            activeSlot.innerText += Math.E.toString();
        }
    }

    /**
     * Delete the value of the currently active slot.
     */
    insertDelAllInput() {
        const activeSlot = document.querySelector(".eq_slot.active");
        activeSlot.innerText = '0';
    }

    /**
     * Delete the last character from the currently active slot.
     */
    insertDelEachInput() {
        const activeSlot = document.querySelector(".eq_slot.active");
        if(activeSlot.innerText == '0') {
            activeSlot.innerText = '0';
        }
        else {
            activeSlot.innerText = activeSlot.innerText.slice(0, -1);
            if(activeSlot.innerText == '') {
                activeSlot.innerText = '0';
            }
        }
    }

    /**
     * Load a decimal point into the active slot.
     */
    insertDecimalInput() {
        const activeSlot = document.querySelector(".eq_slot.active");
        activeSlot.innerText += '.';
    }

    /**
     * Extract the value from a given slot ID.
     * @param {string} slotID 
     * @returns result.
     */
    getSlotVal(slotID) {
        const input = document.getElementById(slotID).innerText;

        if(input.includes("^")) {
            const parts = input.split("^");
            const base = parseFloat(parts[0]);
            const exp = parseFloat(parts[1]);

            if(isNaN(exp)) {
                return base;
            }
            return Math.pow(base, exp);
        }

        if(input.includes("log")) {
            const parts = input.split("log");
            const x = parseFloat(parts[0]);
            const y = parseFloat(parts[1]);
            if(isNaN(y)) {
                x = 2;
                y = x;
            }
            return (Math.log(y)) / (Math.log(x));
        }
        return parseFloat(input) || 0;
    }


    /**
     * Initialize the UI events and layout rendering for the equation mode.
     */
    init() {
        this.equation_list.forEach(item => {
            item.addEventListener("click", () => {
                this.equation_list.forEach(li => li.classList.remove("active"));
                item.classList.add("active");
            });
        });

        //Set up the layout.
        document.getElementById("quad_equation").addEventListener("click", () => {
            this.currentMode = "quadratic";
            this.inputScreen.innerHTML = `
            <div class="equation_row">
                <div class="slot_container">
                    <div class="slot_label">ax<sup>2</sup></div>
                    <div id="val_a_quad" class="eq_slot active">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">bx</div>
                    <div id="val_b_quad" class="eq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">c</div>
                    <div id="val_c_quad" class="eq_slot">0</div>
                </div>
            </div> 
            `

            this.outputScreen.innerText = "";
        });

        document.getElementById("cubic_equation").addEventListener("click" , () => {
            this.currentMode = "cubic";
            this.inputScreen.innerHTML =   `
            <div class="equation_row">
                <div class="slot_container">
                    <div class="slot_label">ax<sup>3</sup></div>
                    <div id="val_a_cub" class="eq_slot active">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">bx<sup>2</sup></div>
                    <div id="val_b_cub" class="eq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">cx</div>
                    <div id="val_c_cub" class="eq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">d</div>
                    <div id="val_d_cub" class="eq_slot">0</div>
                </div>
            </div>
            `
            this.outputScreen.innerText = "";
        });

        document.getElementById("two_sys_equation").addEventListener("click", () => {
            this.currentMode = "two_sys";
            this.inputScreen.innerHTML = `
            <div class="equation_row1">
                <div class="slot_container">
                    <div class="slot_label">ax</div>
                    <div id="val_a_2sys" class="eq_slot active">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">by</div>
                    <div id="val_b_2sys" class="eq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">c</div>
                    <div id="val_c_2sys" class="eq_slot">0</div>
                </div>
            </div>
            <div class="equation_row2">
                <div class="slot_container">
                    <div class="slot_label">dx</div>
                    <div id="val_d_2sys" class="eq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">ey</div>
                    <div id="val_e_2sys" class="eq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">f</div>
                    <div id="val_f_2sys" class="eq_slot">0</div>
                </div>
            </div>
            `
            this.outputScreen.innerText = "";
        });

        document.getElementById("three_sys_equation").addEventListener("click", () => {
            this.currentMode = "three_sys";
            this.inputScreen.innerHTML = `
            <div class="equation_row1">
                <div class="slot_container">
                     <div class="slot_label">ax</div>
                    <div id="val_a_3sys" class="eq_slot active">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">by</div>
                    <div id="val_b_3sys" class="eq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">cz</div>
                    <div id="val_c_3sys" class="eq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">d</div>
                    <div id="val_d_3sys" class="eq_slot">0</div>
                </div>
            </div>
            <div class="equation_row2">
                <div class="slot_container">
                    <div class="slot_label">ex</div>
                    <div id="val_e_3sys" class="eq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">fy</div>
                    <div id="val_f_3sys" class="eq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">gz</div>
                    <div id="val_g_3sys" class="eq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">h</div>
                    <div id="val_h_3sys" class="eq_slot">0</div>
                </div>
            </div>
            <div class="equation_row3">
                <div class="slot_container">
                    <div class="slot_label">kx</div>
                    <div id="val_k_3sys" class="eq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">iy</div>
                    <div id="val_i_3sys" class="eq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">jz</div>
                    <div id="val_j_3sys" class="eq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">m</div>
                    <div id="val_m_3sys" class="eq_slot">0</div>
                </div>
            </div>
            `
            this.outputScreen.innerText = "";
        });

        //Add events to the buttons.
        this.inputScreen.addEventListener('click', (event) => {
            if (event.target.classList.contains('eq_slot')) { 
                const allSlots = this.inputScreen.querySelectorAll('.eq_slot');
                allSlots.forEach(slot => slot.classList.remove('active'));
                event.target.classList.add('active');
            }
        });

        this.basic_button.forEach(button => {
            button.addEventListener("click", () => {
                this.inserBasicInput(button.innerText);
            })
        });

        this.pi_button.addEventListener("click", () => {
            this.insertPiInput();
        });

        this.delAll_button.addEventListener("click", () => {
            this.insertDelAllInput();
        });

        this.delEach_button.addEventListener("click", () => {
            this.insertDelEachInput();
        });

        this.function_button.forEach(button => {
            button.addEventListener("click", () => {
                this.insertFunctionInput(button.innerText);
            })
        });

        this.exponential_button.addEventListener("click", () => {
            const activeSlot = document.querySelector(".eq_slot.active");
            if(activeSlot) {
                if(!activeSlot.innerText.includes("^")) {
                    activeSlot.innerText += "^";
                }
            }
        });

        this.log_button.addEventListener("click", () => {
            const activeSlot = document.querySelector(".eq_slot.active");
            if(activeSlot) {
                if(!activeSlot.innerText.includes("log")) {
                    activeSlot.innerText += "log";
                }
            }
        });

        this.operator_button.forEach(button => {
            button.addEventListener("click", () => {
                const activeSlot = document.querySelector(".eq_slot.active");
                if(activeSlot) {
                    activeSlot.innerText = "Cannot use operator in this mode!";
                }
            })
        });

        this.decimal_button.addEventListener("click", () => {
            this.insertDecimalInput();
        });

        this.e_button.addEventListener("click", () => {
            this.insertEInput();
        });

        // Apply the logic calculation to solve the equation. 
        this.result_button.addEventListener("click", () => {
            if(this.currentMode == "quadratic") {
                const a = this.getSlotVal('val_a_quad');
                const b = this.getSlotVal("val_b_quad");
                const c = this.getSlotVal("val_c_quad");

                let result = this.cal.quadratic_solving(a, b, c);
                this.outputScreen.innerText = result;
            }

            else if(this.currentMode == "cubic") {
                const a = this.getSlotVal('val_a_cub');
                const b = this.getSlotVal('val_b_cub');
                const c = this.getSlotVal('val_c_cub');
                const d = this.getSlotVal('val_d_cub');

                let result = this.cal.cubic_solving(a, b, c, d);
                this.outputScreen.innerText = result;
            }

            else if(this.currentMode == "two_sys") {
                const a = this.getSlotVal('val_a_2sys');
                const b = this.getSlotVal('val_b_2sys');
                const c = this.getSlotVal('val_c_2sys');
                const d = this.getSlotVal('val_d_2sys');
                const e = this.getSlotVal('val_e_2sys');
                const f = this.getSlotVal('val_f_2sys');

                let result = this.cal.two_sys_equation(a, b, c, d, e, f);
                this.outputScreen.innerText = result;
            }

            else{
                const a = this.getSlotVal('val_a_3sys');
                const b = this.getSlotVal('val_b_3sys');
                const c = this.getSlotVal('val_c_3sys');
                const d = this.getSlotVal('val_d_3sys');
                const e = this.getSlotVal('val_e_3sys');
                const f = this.getSlotVal('val_f_3sys');
                const g = this.getSlotVal('val_g_3sys');
                const h = this.getSlotVal('val_h_3sys');
                const k = this.getSlotVal('val_k_3sys');
                const i = this.getSlotVal('val_i_3sys');
                const j = this.getSlotVal('val_j_3sys');
                const m = this.getSlotVal('val_m_3sys');

                let result = this.cal.three_sys_equation(a, b, c, d, e, f, g, h, k, i, j, m);
                this.outputScreen.innerText = result;
            }
        })
 }
}
