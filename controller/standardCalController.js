import calculator from "../logic/StandardCal.js";

export default class StandardController {
    /**
     * constructor of the main elements.
     */
    constructor() {
        this.history_Screen = document.querySelector('#current_equation');
        this.main_Screen = document.querySelector('#main_screen');
        this.function_buttons = document.querySelectorAll('.function_button1');
        this.operator_buttons = document.querySelectorAll('.operator_button1')
        this.basic_buttons = document.querySelectorAll('.basic_button1');
        this.equal_button = document.querySelector('.result_button1');
        this.colon_button = document.querySelector('.decimal_button1');
        this.negating_button = document.querySelector('.negating_button1');
        this.delAll_button = document.querySelector('.delAll_button1');
        this.delCurrent_button = document.querySelector('.delCurrent_button1');
        this.delEach_button = document.querySelector('.delEach_button1');
        this.history_list_ui = document.querySelector('#historyList');
        this.cal = new calculator(this.main_Screen, this.history_Screen, this.history_list_ui);
    }

    /**
     * Attach click events to all buttons.
     */
    init() {
        // Number buttons.
        this.basic_buttons.forEach(button => {
            button.addEventListener('click', () => {
                this.cal.inputNum(button.innerText);
                this.cal.updateScreen();
            });
        });

        // Operator buttons.
        this.operator_buttons.forEach(button => {
            button.addEventListener('click', () => {
                this.cal.inputOperator(button.innerText);
                this.cal.updateScreen();
            });
        });

        //Unary functions. 
        this.function_buttons.forEach(button => {
            button.addEventListener('click', () => {
                this.cal.functioningOption(button.innerText);
                this.cal.updateScreen();
            });
        });

        // Equal button.
        this.equal_button.addEventListener('click', () => {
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
        this.colon_button.addEventListener('click', () => {
            this.cal.decimalOption();
            this.cal.updateScreen();
        });
    }
}
