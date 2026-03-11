import InequationCal from "../logic/InequationCal.js";

export default class InequationController {
    /**
     * constructor of the main elements.
     */
    constructor() {
            this.inputScreen = document.querySelector("#inputScreen2");
            this.outputScreen = document.querySelector("#outputScreen2");
            this.inequation_list = document.querySelectorAll(".inequation_list li");
            this.pi_button = document.querySelector(".pi_button3");
            this.basic_button = document.querySelectorAll(".basic_button3");
            this.delAll_button = document.querySelector(".delAll_button3");
            this.delEach_button = document.querySelector(".delEach_button3");
            this.function_button = document.querySelectorAll(".function_button3");
            this.exponential_button = document.querySelector(".exponential_button3");
            this.log_button = document.querySelector(".logarithm_button3");
            this.operator_button = document.querySelectorAll(".operator_button3");
            this.decimal_button = document.querySelector(".decimal_button3");
            this.result_button = document.querySelector(".result_button3");
            this.e_button = document.querySelector(".e_button3");
            this.cal = new InequationCal();
            this.currentMode = "";
    }

    /**
     * Insert basic buttons' values into the currently active slot.
     * @param {string} input 
     */
    inserBasicInput(input) {
        const activeSlot = document.querySelector(".ineq_slot.active");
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
        const activeSlot = document.querySelector(".ineq_slot.active");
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
        const activeSlot = document.querySelector(".ineq_slot.active");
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
        const activeSlot = document.querySelector(".ineq_slot.active");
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
        const activeSlot = document.querySelector(".ineq_slot.active");
        activeSlot.innerText = '0';
    }

    /**
     * Delete the last character from the currently active slot.
     */
    insertDelEachInput() {
        const activeSlot = document.querySelector(".ineq_slot.active");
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
        const activeSlot = document.querySelector(".ineq_slot.active");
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
        this.inequation_list.forEach(item => {
            item.addEventListener("click", () => {
                this.inequation_list.forEach(li => li.classList.remove("active"));
                item.classList.add("active");
            });
        });

        //Set up the layout.
        document.getElementById("quad_inequation_greater").addEventListener("click", () => {
            this.currentMode = "quadratic_greater";
            this.inputScreen.innerHTML = `
            <div class="inequation_row">
                <div class="slot_container">
                    <div class="slot_label">ax<sup>2</sup></div>
                    <div id="val_a_quad_greater" class="ineq_slot active">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">bx</div>
                    <div id="val_b_quad_greater" class="ineq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">c<sup>2</sup></div>
                    <div id="val_c_quad_greater" class="ineq_slot">0</div>
                </div>
            </div> 
            `

            this.outputScreen.innerText = "";
        });

        document.getElementById("quad_inequation_less").addEventListener("click" , () => {
            this.currentMode = "quadratic_less";
            this.inputScreen.innerHTML =   `
            <div class="inequation_row">
                <div class="slot_container">
                    <div class="slot_label">ax<sup>2</sup></div>
                    <div id="val_a_quad_less" class="ineq_slot active">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">bx</div>
                    <div id="val_b_quad_less" class="ineq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">c<sup>2</sup></div>
                    <div id="val_c_quad_less" class="ineq_slot">0</div>
                </div>
            </div>
            `
            this.outputScreen.innerText = "";
        });

        document.getElementById("quad_inequation_greater_equal").addEventListener("click" , () => {
            this.currentMode = "quadratic_greater_equal";
            this.inputScreen.innerHTML =   `
            <div class="inequation_row">
                <div class="slot_container">
                    <div class="slot_label">ax<sup>2</sup></div>
                    <div id="val_a_quad_greater_equal" class="ineq_slot active">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">bx</div>
                    <div id="val_b_quad_greater_equal" class="ineq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">c</div>
                    <div id="val_c_quad_greater_equal" class="ineq_slot">0</div>
                </div>
            </div>
            `
            this.outputScreen.innerText = "";
        });

        document.getElementById("quad_inequation_less_equal").addEventListener("click" , () => {
            this.currentMode = "quadratic_less_equal";
            this.inputScreen.innerHTML =   `
            <div class="inequation_row">
                <div class="slot_container">
                    <div class="slot_label">ax<sup>2</sup></div>
                    <div id="val_a_quad_less_equal" class="ineq_slot active">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">bx</div>
                    <div id="val_b_quad_less_equal" class="ineq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">c</div>
                    <div id="val_c_quad_less_equal" class="ineq_slot">0</div>
                </div>
            </div>
            `
            this.outputScreen.innerText = "";
        });

        document.getElementById("cubic_inequation_greater").addEventListener("click" , () => {
            this.currentMode = "cubic_greater";
            this.inputScreen.innerHTML =   `
            <div class="inequation_row">
                <div class="slot_container">
                    <div class="slot_label">ax<sup>3</sup></div>
                    <div id="val_a_cubic_greater" class="ineq_slot active">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">bx<sup>2</sup></div>
                    <div id="val_b_cubic_greater" class="ineq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">cx</div>
                    <div id="val_c_cubic_greater" class="ineq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">d</div>
                    <div id="val_d_cubic_greater" class="ineq_slot">0</div>
                </div>
            </div>
            `
            this.outputScreen.innerText = "";
        });

        document.getElementById("cubic_inequation_less").addEventListener("click" , () => {
            this.currentMode = "cubic_less";
            this.inputScreen.innerHTML =   `
            <div class="inequation_row">
                <div class="slot_container">
                    <div class="slot_label">ax<sup>3</sup></div>
                    <div id="val_a_cubic_less" class="ineq_slot active">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">bx<sup>2</sup></div>
                    <div id="val_b_cubic_less" class="ineq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">cx</div>
                    <div id="val_c_cubic_less" class="ineq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">d</div>
                    <div id="val_d_cubic_less" class="ineq_slot">0</div>
                </div>
            </div>
            `
            this.outputScreen.innerText = "";
        });

        document.getElementById("cubic_inequation_greater_equal").addEventListener("click" , () => {
            this.currentMode = "cubic_greater_equal";
            this.inputScreen.innerHTML =   `
            <div class="inequation_row">
                <div class="slot_container">
                    <div class="slot_label">ax<sup>3</sup></div>
                    <div id="val_a_cubic_greater_equal" class="ineq_slot active">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">bx<sup>2</sup></div>
                    <div id="val_b_cubic_greater_equal" class="ineq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">cx</div>
                    <div id="val_c_cubic_greater_equal" class="ineq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">d<</div>
                    <div id="val_d_cubic_greater_equal" class="ineq_slot">0</div>
                </div>
            </div>
            `
            this.outputScreen.innerText = "";
        });

        document.getElementById("cubic_inequation_less_equal").addEventListener("click" , () => {
            this.currentMode = "cubic_less_equal";
            this.inputScreen.innerHTML =   `
            <div class="inequation_row">
                <div class="slot_container">
                    <div class="slot_label">ax<sup>3</sup></div>
                    <div id="val_a_cubic_less_equal" class="ineq_slot active">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">bx<sup>2</sup></div>
                    <div id="val_b_cubic_less_equal" class="ineq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">cx</div>
                    <div id="val_c_cubic_less_equal" class="ineq_slot">0</div>
                </div>
                <div class="slot_container">
                    <div class="slot_label">d<sup>3</sup></div>
                    <div id="val_d_cubic_less_equal" class="ineq_slot">0</div>
                </div>
            </div>
            `
            this.outputScreen.innerText = "";
        });

        //Add events to the buttons.
        this.inputScreen.addEventListener('click', (event) => {
            if (event.target.classList.contains('ineq_slot')) { 
                const allSlots = this.inputScreen.querySelectorAll('.ineq_slot');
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
            const activeSlot = document.querySelector(".ineq_slot.active");
            if(activeSlot) {
                if(!activeSlot.innerText.includes("^")) {
                    activeSlot.innerText += "^";
                }
            }
        });

        this.log_button.addEventListener("click", () => {
            const activeSlot = document.querySelector(".ineq_slot.active");
            if(activeSlot) {
                if(!activeSlot.innerText.includes("log")) {
                    activeSlot.innerText += "log";
                }
            }
        });

        this.operator_button.forEach(button => {
            button.addEventListener("click", () => {
                const activeSlot = document.querySelector(".ineq_slot.active");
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
            if(this.currentMode == "quadratic_greater") {
                const a = this.getSlotVal('val_a_quad_greater');
                const b = this.getSlotVal("val_b_quad_greater");
                const c = this.getSlotVal("val_c_quad_greater");
                let result = this.cal.quad_greater(a, b, c);
                this.outputScreen.innerText = result;
            }

            else if(this.currentMode == "quadratic_less") {
                const a = this.getSlotVal('val_a_quad_less');
                const b = this.getSlotVal("val_b_quad_less");
                const c = this.getSlotVal("val_c_quad_less");
                let result = this.cal.quad_less(a, b, c);
                this.outputScreen.innerText = result;
            }

            else if(this.currentMode == "quadratic_greater_equal") {
                const a = this.getSlotVal('val_a_quad_greater_equal');
                const b = this.getSlotVal("val_b_quad_greater_equal");
                const c = this.getSlotVal("val_c_quad_greater_equal");
                let result = this.cal.quad_greater_equal(a, b, c);
                this.outputScreen.innerText = result;
            }

            else if(this.currentMode == "quadratic_less_equal") {
                const a = this.getSlotVal('val_a_quad_less_equal');
                const b = this.getSlotVal("val_b_quad_less_equal");
                const c = this.getSlotVal("val_c_quad_less_equal");
                let result = this.cal.quad_less_equal(a, b, c);
                this.outputScreen.innerText = result;
            }

            else if(this.currentMode == "cubic_greater") {
                const a = this.getSlotVal('val_a_cubic_greater');
                const b = this.getSlotVal('val_b_cubic_greater');
                const c = this.getSlotVal('val_c_cubic_greater');
                const d = this.getSlotVal('val_d_cubic_greater');

                let result = this.cal.cubic_greater(a, b, c, d);
                this.outputScreen.innerText = result;
            }

            else if(this.currentMode == "cubic_less") {
                const a = this.getSlotVal('val_a_cubic_less');
                const b = this.getSlotVal('val_b_cubic_less');
                const c = this.getSlotVal('val_c_cubic_less');
                const d = this.getSlotVal('val_d_cubic_less');

                let result = this.cal.cubic_less(a, b, c, d);
                this.outputScreen.innerText = result;
            }

            else if(this.currentMode == "cubic_greater_equal") {
                const a = this.getSlotVal('val_a_cubic_greater_equal');
                const b = this.getSlotVal('val_b_cubic_greater_equal');
                const c = this.getSlotVal('val_c_cubic_greater_equal');
                const d = this.getSlotVal('val_d_cubic_greater_equal');

                let result = this.cal.cubic_greater_equal(a, b, c, d);
                this.outputScreen.innerText = result;
            }

            else {
                const a = this.getSlotVal('val_a_cubic_less_equal');
                const b = this.getSlotVal('val_b_cubic_less_equal');
                const c = this.getSlotVal('val_c_cubic_less_equal');
                const d = this.getSlotVal('val_d_cubic_less_equal');

                let result = this.cal.cubic_less_equal(a, b, c, d);
                this.outputScreen.innerText = result;
            }
        });
    }
}