export default class calculator {
    /**
     * Constructor of the important elements.
     * @param {HTMLElement} main_Screen 
     * @param {HTMLElement} his_Screen 
     * @param {HTMLElement} history_list_ui 
     */
    constructor(main_Screen, his_Screen, history_list_ui) {
        this.current_typing = '0'; //represent the value that is just loaded in the main screen.
        this.prev_typing = ''; //represent the value that is loaded in the history screen.
        this.operator = undefined; //current operator.
        this.first_Value = ''; //store the previously typed value (for calculation).
        this.history_Screen = his_Screen;
        this.main_Screen = main_Screen;
        this.isCalculated = false; //check whether the current calculation is done.
        this.history_list_ui = history_list_ui; //the list of history calculations.
    }

    /**
     * Setting for deleteAll button.
     */
    deleteAll() {
        this.current_typing = '0';
        this.prev_typing = '';
        this.operator = undefined;
        this.first_Value = ''
    }

    /**
     * Setting for deleteCurrent button.
     */
    deleteCurrentTyping() {
        this.current_typing = '0'
        this.first_Value =''
    }

    /**
     * Setting for deleteEachElement button.
     * @returns 
     */
    deleteEachElement() {
        if(this.current_typing == '0') {
            return;
        }
        this.current_typing = this.current_typing.slice(0, -1);
        if(this.current_typing == '') {
            this.current_typing = '0';
        }
    }

    /**
     * Setting for inputting values.
     * @param {string} input 
     * @returns 
     */
    inputNum(input) {
        //If a calculation has been done, load in new input.
        if(this.isCalculated) {
            this.current_typing = input.toString();
            this.isCalculated = false;
            return;
        }
        if(this.current_typing == '0') {
            this.current_typing = ''
            this.current_typing = this.current_typing + input.toString();
            return;
        }
        this.current_typing = this.current_typing + input.toString();
    }

    /**
     * Setting for inputting operators.
     * @param {string} operator 
     * @returns 
     */
    inputOperator(operator) {
        this.isCalculated = false;

        //Handle the case when changing the operator without entering a number.
        if (this.current_typing == '') {
            if(this.first_Value !== '') {
                this.operator = operator;
                this.prev_typing = this.first_Value;
            }
            return;
        }

         //Consecutive calculation: if there is an existing equation, calculate it first.
        if(this.first_Value !== '') {
            let currentEquation = `${this.first_Value} ${this.operator} ${this.current_typing} =`;
            this.compute();
            this.addToHistoryList(currentEquation, this.current_typing);
        }
        this.operator = operator;
        this.first_Value = this.current_typing;
        this.prev_typing = this.current_typing;
        this.current_typing = '';
    }

    /**
     * Calculating function.
     * @returns 
     */
    compute() {
        let result;
        const first_Num = parseFloat(this.first_Value);
        const second_Num = parseFloat(this.current_typing);
        if (isNaN(first_Num) || isNaN(second_Num)) {
            return;
        }
        switch (this.operator) {
            case '+':
                result = first_Num + second_Num;
                break;
            case '−':
                result = first_Num - second_Num;
                break;
            case '×':
                result = first_Num * second_Num;
                break;
            case '÷':
                result = first_Num / second_Num;
                break;
            case '%':
                result = first_Num % second_Num;
                break;
            default:
                return;
        }
        this.current_typing = result.toString();
    }

    /**
     * Final result when the '=' button is pressed.
     * @returns 
     */
    outputOperator() {
        if(this.first_Value == '' || this.current_typing == '') {
            return;
        }
        let equationString = `${this.first_Value} ${this.operator} ${this.current_typing} =`;
        this.compute();

        //Reset the calculation state.
        this.operator = undefined;
        this.first_Value = '';
        this.prev_typing = equationString;
        this.isCalculated = true;
        this.addToHistoryList(equationString, this.current_typing);
    }

    /**
     * Assign the sign (positive or negative) to the current number.
     */
    negatingOperator() {
        this.current_typing = this.current_typing * (-1);
    }

    /**
     * Handles all operations that require 1 input.
     * @param {string} button 
     * @returns 
     */
    functioningOption(button) {
        let result;
        let current_Num = parseFloat(this.current_typing);
        if(isNaN(parseFloat(this.current_typing))) {
            return;
        }

        let functionString = "";
        switch (button) {
            case '1/x':
                if(this.current_typing == '0') {
                    this.current_typing = "Cannot divide by 0";
                    return;
                }
                result = 1/current_Num;
                functionString = `1/(${current_Num})`;
                break;
            case 'x2':
                result = Math.pow(current_Num, 2);
                functionString = `sqr(${current_Num})`;
                break;
            case '2√x':
                if(current_Num < 0) {
                    this.current_typing = "Invalid input";
                    return;
                }
                result = Math.sqrt(current_Num);
                functionString = `sqrt(${current_Num})`;
                break;
            default:
                return;
        }
        this.current_typing = result.toString();

        //Append the function to the previous expression if consecutive operations occur.
        if(this.operator != null && this.first_Value !== '') {
            this.prev_typing = `${this.first_Value} ${this.operator} ${functionString}`;
        }
        else {
            this.prev_typing = functionString;
        }
        this.isCalculated = true;
        this.addToHistoryList(this.prev_typing + " =", this.current_typing)
    }

    /**
     * Add a decimal point to the current number.
     */
    decimalOption() {
        this.current_typing = this.current_typing + '.'
    }

    /**
     * Update the HTML elements to show to the screens.
     */
    updateScreen() {
        this.main_Screen.innerText = this.current_typing;
        if(this.isCalculated) {
            this.history_Screen.innerText = this.prev_typing;
        }

        else if(this.operator != null) {
            this.history_Screen.innerText = this.prev_typing + this.operator;
        }

        else {
            this.history_Screen.innerText = '';
        }
    }

    /**
     * Push the equations to the history list.
     * @param {string} equation 
     * @param {string} result 
     * @returns 
     */
    addToHistoryList(equation, result) {
        if(!this.history_list_ui) {
            return;
        }
        const li = document.createElement('li');
        li.innerHTML = `
        <div class="hist_eq">${equation}</div>
        <div class="hist_res">${result}</div>
        `;
        this.history_list_ui.prepend(li);
    }
}