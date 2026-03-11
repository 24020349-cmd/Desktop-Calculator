import scieCal from "../logic/ScientificCal.js";

export default class ScientificController {
    constructor() {
        /**
        * constructor of the main elements.
        */
        this.history_Screen = document.querySelector('#current_equation4');
        this.main_Screen = document.querySelector('#main_screen4');
        this.function_button = document.querySelectorAll('.function_button4');
        this.operator_button = document.querySelectorAll('.operator_button4');
        this.pi_button = document.querySelector('.pi_button4');
        this.e_button = document.querySelector('.e_button4');
        this.delAll_button = document.querySelector('.delAll_button4');
        this.delEach_button = document.querySelector('.delEach_button4');
        this.delCurrent_button = document.querySelector('.delCurrent_button4');
        this.trigo_button = document.querySelectorAll('.trigo_button4');
        this.negating_button = document.querySelector('.negating_button4');
        this.decimal_button = document.querySelector('.decimal_button4');
        this.basic_button = document.querySelectorAll('.basic_button4');
        this.result_button = document.querySelector('.result_button4');
        this.history_list_ui = document.querySelector('#historyList');
        this.cal = new scieCal(this.main_Screen, this.history_Screen, this.history_list_ui);
    }

    /**
     * Attach click events to all buttons.
     */
    init() {
        // Number buttons.
        this.basic_button.forEach(button => {
            button.addEventListener('click', () => {
                this.cal.inputNum(button.innerText);
                this.cal.updateScreen();
            });
        });

        // Operator buttons.
        this.operator_button.forEach(button => {
            button.addEventListener('click', () => {
                this.cal.inputOperator(button.innerText);
                this.cal.updateScreen();
            });
        });

        //Unary functions. 
        this.function_button.forEach(button => {
            button.addEventListener('click', () => {
                this.cal.functioningOption(button.innerText);
                this.cal.updateScreen();
            });
        });

        // Equal button.
        this.result_button.addEventListener('click', () => {
            this.cal.outputOperator();
            this.cal.updateScreen();
        });

        // DeleteAll button.
        this.delAll_button.addEventListener('click', () => {
            this.cal.deleteAll();
            this.cal.updateScreen();
        });

        // DeleteCurrentEntry button.
        this.delCurrent_button.addEventListener('click', () => {
            this.cal.deleteCurrentTyping();
            this.cal.updateScreen();
        });

        // DeleteEach button.
        this.delEach_button.addEventListener('click', () => {
            this.cal.deleteEachElement();
            this.cal.updateScreen();
        });

        // Sign-adding button.
        this.negating_button.addEventListener('click', () => {
            this.cal.negatingOperator();
            this.cal.updateScreen();
        });

        // Decimal point button.
        this.decimal_button.addEventListener('click', () => {
            this.cal.decimalOption();
            this.cal.updateScreen();
        });

        // Trigonometric buttons.
        this.trigo_button.forEach(button => {
            button.addEventListener("click", () => {
                this.cal.trigoInput(button.innerText);
                this.cal.updateScreen();
            });
        });

        // Const PI button.
        this.pi_button.addEventListener("click", () => {
            this.cal.PIInput();
            this.cal.updateScreen();
        });

        // Const E button.
        this.e_button.addEventListener("click", () => {
            this.cal.EInput();
            this.cal.updateScreen();
        });
    } 
}