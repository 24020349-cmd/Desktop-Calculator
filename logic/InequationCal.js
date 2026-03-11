import EquationCal from "./EquationCal.js";
export default class InequationCal {
    constructor() {}

    /**
     * Quadratic inequation solving (greater).
     * @param {number} a 
     * @param {number} b 
     * @param {number} c 
     * @returns result
     */
    quad_greater(a, b, c) {
        if(a == 0) {
            if(b == 0) {
                if(c == 0) {
                    return "No Solutions!";
                }
                else {
                    if(c < 0) {
                        return "No Solutions!";
                    }
                    else {
                        return "Infinite Solutions!"
                    }
                }
            }
            else {
                if(b < 0) {
                    if(c == 0) {
                        let result = 0;
                        return `x < ${result.toFixed(4)}`;
                    }
                    else {
                        let result = parseFloat(-c/b);
                        return `x < ${result.toFixed(4)}`;
                    }
                }
                else {
                    if(c == 0) {
                        let result = 0;
                        return `x > ${result.toFixed(4)}`;
                    }
                    else {
                        let result = parseFloat(-c/b);
                        return `x > ${result.toFixed(4)}`;
                    }
                }
            }
        }
        else {
            if(a > 0) {
                if(b == 0) {
                    if(c == 0) {
                        let result = 0;
                        return `x > ${result.toFixed(4)} OR x < ${result.toFixed(4)}`;
                    }
                    else {
                        if(c > 0) {
                            return "Infinite Solutions!";
                        }
                        else {
                            let preResult = parseFloat(-c/a);
                            let result1 = Math.sqrt(preResult);
                            let result2 = Math.sqrt(preResult) * (-1);
                            return `x > ${result1.toFixed(4)} OR x < ${result2.toFixed(4)}`;
                        }
                    }
                }
                else {
                    if(b > 0) {
                        if(c == 0) {
                            let preResult1 = 0;
                            let preResult2 = parseFloat(-b/a);
                            let result1 = (preResult1 > preResult2) ? preResult1 : preResult2;
                            let result2 = (preResult1 < preResult2) ? preResult1 : preResult2;
                            return `x > ${result1.toFixed(4)} OR x < ${result2.toFixed(4)}`;
                        }
                    }
                    else {
                        if(c == 0) {
                            let preResult1 = 0;
                            let preResult2 = parseFloat(-b/a);
                            let result1 = (preResult1 > preResult2) ? preResult1 : preResult2;
                            let result2 = (preResult1 < preResult2) ? preResult1 : preResult2;
                            return `x > ${result1.toFixed(4)} OR x < ${result2.toFixed(4)}`;
                        }
                    }
                }
            }
            else {
                if(b == 0) {
                    if(c == 0) {
                        return "No Solutions!";
                    }
                    else {
                        if(c > 0) {
                            let preResult = parseFloat(-c/a);
                            let result1 = Math.sqrt(preResult);
                            let result2 = Math.sqrt(preResult) * (-1);
                            return `${result2.toFixed(4)} < x < ${result1.toFixed(4)}`;
                        }
                        else {
                            return "No Solutions!";
                        }
                    }
                }
                else {
                    if(b > 0) {
                        if(c == 0) {
                            let preResult1 = 0;
                            let preResult2 = parseFloat(-b/a);
                            return `${preResult1.toFixed(4)} < x < ${preResult2.toFixed(4)}`;
                        }
                    }
                    else {
                        let preResult1 = 0;
                        let preResult2 = parseFloat(-b/a);
                        return `${preResult2.toFixed(4)} < x < ${preResult1.toFixed(4)}`;
                    }
                }
            }
        }
        let delta = parseFloat(Math.pow(b, 2) - 4*a*c);
        //3 cases of delta.
        if(delta > 0) {
            let result1 = parseFloat((-b + Math.sqrt(delta)) / (2 * a));
            let result2 = parseFloat((-b - Math.sqrt(delta)) / (2 * a));
            if(a > 0) {
                if(result1 > result2) {
                    return `x > ${result1.toFixed(4)} OR x < ${result2.toFixed(4)}`;
                }
                else {
                    return `x > ${result2.toFixed(4)} OR x < ${result1.toFixed(4)}`;
                }
            }
            else {
                if(result1 > result2) {
                    return `${result2.toFixed(4)} < x < ${result1.toFixed(4)}`;
                }
                else {
                    return `${result1.toFixed(4)} < x < ${result2.toFixed(4)}`;
                }
            }
        }

        else if(delta == 0) {
            let result = parseFloat(-b / (2 * a));
            if(a > 0) {
                return `x != ${result.toFixed(4)}`;
            }
            else {
                return "No Solutions!";
            }
        }

        else {
            if(a > 0) {
                return "Infinite Solutions!";
            }
            else {
                return "No Solutions!";
            }
        }
    }

    /**
     * Quadratic inequation solving (less).
     * @param {number} a 
     * @param {number} b 
     * @param {number} c 
     * @returns result.
     */
    quad_less(a, b, c) {
        if(a == 0) {
            if(b == 0) {
                if(c == 0) {
                    return "No Solutions!";
                }
                else {
                    if(c < 0) {
                        return "Infinite Solutions!";
                    }
                    else {
                        return "No Solutions!"
                    }
                }
            }
            else {
                if(b < 0) {
                    if(c == 0) {
                        let result = 0;
                        return `x > ${result.toFixed(4)}`;
                    }
                    else {
                        let result = parseFloat(-c/b);
                        return `x > ${result.toFixed(4)}`;
                    }
                }
                else {
                    if(c == 0) {
                        let result = 0;
                        return `x < ${result.toFixed(4)}`;
                    }
                    else {
                        let result = parseFloat(-c/b);
                        return `x < ${result.toFixed(4)}`;
                    }
                }
            }
        }
        else {
            if(a > 0) {
                if(b == 0) {
                    if(c == 0) {
                        return "No Solutions!";
                    }
                    else {
                        if(c > 0) {
                            return "No Solutions!";
                        }
                        else {
                            let preResult = parseFloat(-c/a);
                            let result1 = Math.sqrt(preResult);
                            let result2 = Math.sqrt(preResult) * (-1);
                            return `${result2.toFixed(4)} < x < ${result1.toFixed(4)}`;
                        }
                    }
                }
                else {
                    if(b > 0) {
                        if(c == 0) {
                            let preResult1 = 0;
                            let preResult2 = parseFloat(-b/a);
                            return `${preResult2.toFixed(4)} < x < ${preResult1.toFixed(4)}`;
                        }
                    }
                    else {
                        if(c == 0) {
                            let preResult1 = 0;
                            let preResult2 = parseFloat(-b/a);
                            return `x > ${preResult1.toFixed(4)} < x < ${preResult2.toFixed(4)}`;
                        }
                    }
                }
            }
            else {
                if(b == 0) {
                    if(c == 0) {
                        return "x != 0";
                    }
                    else {
                        if(c > 0) {
                            let preResult = parseFloat(-c/a);
                            let result1 = Math.sqrt(preResult);
                            let result2 = Math.sqrt(preResult) * (-1);
                            return `x > ${result1.toFixed(4)} OR x < ${result2.toFixed(4)}`;
                        }
                        else {
                            return "Infinite Solutions!";
                        }
                    }
                }
                else {
                    if(b > 0) {
                        if(c == 0) {
                            let preResult1 = 0;
                            let preResult2 = parseFloat(-b/a);
                            return `x < ${preResult1.toFixed(4)} OR x > ${preResult2.toFixed(4)}`;
                        }
                    }
                    else {
                        let preResult1 = 0;
                        let preResult2 = parseFloat(-b/a);
                        return `x < ${preResult2.toFixed(4)} OR x > ${preResult1.toFixed(4)}`;
                    }
                }
            }
        }
        let delta = parseFloat(Math.pow(b, 2) - 4*a*c);
        //3 cases of delta.
        if(delta > 0) {
            let result1 = parseFloat((-b + Math.sqrt(delta)) / (2 * a));
            let result2 = parseFloat((-b - Math.sqrt(delta)) / (2 * a));
            if(a > 0) {
                if(result1 > result2) {
                    return `${result2.toFixed(4)} < x < ${result1.toFixed(4)}`;
                }
                else {
                    return `${result1.toFixed(4)} < x < ${result2.toFixed(4)}`;
                }
            }
            else {
                if(result1 > result2) {
                    return `x > ${result1.toFixed(4)} OR x < ${result2.toFixed(4)}`;
                }
                else {
                    return `x > ${result2.toFixed(4)} OR x < ${result1.toFixed(4)}`;
                }
            }
        }

        else if(delta == 0) {
            let result = parseFloat(-b / (2 * a));
            if(a > 0) {
                return "No Solutions!";
            }
            else {
                return `x != ${result.toFixed(4)}`;
            }
        }

        else {
            if(a > 0) {
                return "No Solutions!";
            }
            else {
                return "Infinite Solutions!";
            }
        }
    }

    /**
     * Quadratic inequation solving (greater or equal).
     * @param {number} a 
     * @param {number} b 
     * @param {number} c 
     * @returns result.
     */
    quad_greater_equal(a, b, c) {
        if(a == 0) {
            if(b == 0) {
                if(c == 0) {
                    return "Infinite Solutions!";
                }
                else {
                    if(c < 0) {
                        return "No Solutions!";
                    }
                    else {
                        return "Infinite Solutions!"
                    }
                }
            }
            else {
                if(b < 0) {
                    if(c == 0) {
                        let result = 0;
                        return `x <= ${result.toFixed(4)}`;
                    }
                    else {
                        let result = parseFloat(-c/b);
                        return `x <= ${result.toFixed(4)}`;
                    }
                }
                else {
                    if(c == 0) {
                        let result = 0;
                        return `x >= ${result.toFixed(4)}`;
                    }
                    else {
                        let result = parseFloat(-c/b);
                        return `x >= ${result.toFixed(4)}`;
                    }
                }
            }
        }
        else {
            if(a > 0) {
                if(b == 0) {
                    if(c == 0) {
                        return `Infinite Solutions!`;
                    }
                    else {
                        if(c > 0) {
                            return "No Solutions!";
                        }
                        else {
                            let preResult = parseFloat(-c/a);
                            let result1 = Math.sqrt(preResult);
                            let result2 = Math.sqrt(preResult) * (-1);
                            return `x >= ${result1.toFixed(4)} OR x <= ${result2.toFixed(4)}`;
                        }
                    }
                }
                else {
                    if(b > 0) {
                        if(c == 0) {
                            let preResult1 = 0;
                            let preResult2 = parseFloat(-b/a);
                            let result1 = (preResult1 > preResult2) ? preResult1 : preResult2;
                            let result2 = (preResult1 < preResult2) ? preResult1 : preResult2;
                            return `x >= ${result1.toFixed(4)} OR x <= ${result2.toFixed(4)}`;
                        }
                    }
                    else {
                        if(c == 0) {
                            let preResult1 = 0;
                            let preResult2 = parseFloat(-b/a);
                            let result1 = (preResult1 > preResult2) ? preResult1 : preResult2;
                            let result2 = (preResult1 < preResult2) ? preResult1 : preResult2;
                            return `x >= ${result1.toFixed(4)} OR x <= ${result2.toFixed(4)}`;
                        }
                    }
                }
            }
            else {
                if(b == 0) {
                    if(c == 0) {
                        return "x = 0";
                    }
                    else {
                        if(c > 0) {
                            let preResult = parseFloat(-c/a);
                            let result1 = Math.sqrt(preResult);
                            let result2 = Math.sqrt(preResult) * (-1);
                            return `${result2.toFixed(4)} <= x <= ${result1.toFixed(4)}`;
                        }
                        else {
                            return "No Solutions!";
                        }
                    }
                }
                else {
                    if(b > 0) {
                        if(c == 0) {
                            let preResult1 = 0;
                            let preResult2 = parseFloat(-b/a);
                            return `${preResult1.toFixed(4)} <= x <= ${preResult2.toFixed(4)}`;
                        }
                    }
                    else {
                        let preResult1 = 0;
                        let preResult2 = parseFloat(-b/a);
                        return `${preResult2.toFixed(4)} <= x <= ${preResult1.toFixed(4)}`;
                    }
                }
            }
        }
        let delta = parseFloat(Math.pow(b, 2) - 4*a*c);
        //3 cases of delta.
        if(delta > 0) {
            let result1 = parseFloat((-b + Math.sqrt(delta)) / (2 * a));
            let result2 = parseFloat((-b - Math.sqrt(delta)) / (2 * a));
            if(a > 0) {
                if(result1 > result2) {
                    return `x >= ${result1.toFixed(4)} OR x <= ${result2.toFixed(4)}`;
                }
                else {
                    return `x >= ${result2.toFixed(4)} OR x <= ${result1.toFixed(4)}`;
                }
            }
            else {
                if(result1 > result2) {
                    return `${result2.toFixed(4)} <= x <= ${result1.toFixed(4)}`;
                }
                else {
                    return `${result1.toFixed(4)} <= x <= ${result2.toFixed(4)}`;
                }
            }
        }

        else if(delta == 0) {
            let result = parseFloat(-b / (2 * a));
            if(a > 0) {
                return "Infinite Solutions!";
            }
            else {
                return "x = 0";
            }
        }

        else {
            if(a > 0) {
                return "Infinite Solutions!";
            }
            else {
                return "No Solutions!";
            }
        }
    }
    /**
     * Quadratic inequation solving (less or equal).
     * @param {number} a 
     * @param {number} b 
     * @param {number} c 
     * @returns result. 
     */
    quad_less_equal(a, b, c) {
        if(a == 0) {
            if(b == 0) {
                if(c == 0) {
                    return "Infinite Solutions!";
                }
                else {
                    if(c < 0) {
                        return "Infinite Solutions!";
                    }
                    else {
                        return "No Solutions!"
                    }
                }
            }
            else {
                if(b < 0) {
                    if(c == 0) {
                        let result = 0;
                        return `x >= ${result.toFixed(4)}`;
                    }
                    else {
                        let result = parseFloat(-c/b);
                        return `x >= ${result.toFixed(4)}`;
                    }
                }
                else {
                    if(c == 0) {
                        let result = 0;
                        return `x <= ${result.toFixed(4)}`;
                    }
                    else {
                        let result = parseFloat(-c/b);
                        return `x <= ${result.toFixed(4)}`;
                    }
                }
            }
        }
        else {
            if(a > 0) {
                if(b == 0) {
                    if(c == 0) {
                        return "x = 0";
                    }
                    else {
                        if(c > 0) {
                            return "No Solutions!";
                        }
                        else {
                            let preResult = parseFloat(-c/a);
                            let result1 = Math.sqrt(preResult);
                            let result2 = Math.sqrt(preResult) * (-1);
                            return `${result2.toFixed(4)} <= x <= ${result1.toFixed(4)}`;
                        }
                    }
                }
                else {
                    if(b > 0) {
                        if(c == 0) {
                            let preResult1 = 0;
                            let preResult2 = parseFloat(-b/a);
                            return `${preResult2.toFixed(4)} <= x <= ${preResult1.toFixed(4)}`;
                        }
                    }
                    else {
                        if(c == 0) {
                            let preResult1 = 0;
                            let preResult2 = parseFloat(-b/a);
                            return `x > ${preResult1.toFixed(4)} <= x <= ${preResult2.toFixed(4)}`;
                        }
                    }
                }
            }
            else {
                if(b == 0) {
                    if(c == 0) {
                        return "Infinite Solutions!";
                    }
                    else {
                        if(c > 0) {
                            let preResult = parseFloat(-c/a);
                            let result1 = Math.sqrt(preResult);
                            let result2 = Math.sqrt(preResult) * (-1);
                            return `x >= ${result1.toFixed(4)} OR x <= ${result2.toFixed(4)}`;
                        }
                        else {
                            return "Infinite Solutions!";
                        }
                    }
                }
                else {
                    if(b > 0) {
                        if(c == 0) {
                            let preResult1 = 0;
                            let preResult2 = parseFloat(-b/a);
                            return `x <= ${preResult1.toFixed(4)} OR x >= ${preResult2.toFixed(4)}`;
                        }
                    }
                    else {
                        let preResult1 = 0;
                        let preResult2 = parseFloat(-b/a);
                        return `x <= ${preResult2.toFixed(4)} OR x >= ${preResult1.toFixed(4)}`;
                    }
                }
            }
        }
        let delta = parseFloat(Math.pow(b, 2) - 4*a*c);
        //3 cases of delta.
        if(delta > 0) {
            let result1 = parseFloat((-b + Math.sqrt(delta)) / (2 * a));
            let result2 = parseFloat((-b - Math.sqrt(delta)) / (2 * a));
            if(a > 0) {
                if(result1 > result2) {
                    return `${result2.toFixed(4)} <= x <= ${result1.toFixed(4)}`;
                }
                else {
                    return `${result1.toFixed(4)} <= x <= ${result2.toFixed(4)}`;
                }
            }
            else {
                if(result1 > result2) {
                    return `x >= ${result1.toFixed(4)} OR x <= ${result2.toFixed(4)}`;
                }
                else {
                    return `x >= ${result2.toFixed(4)} OR x <= ${result1.toFixed(4)}`;
                }
            }
        }

        else if(delta == 0) {
            let result = parseFloat(-b / (2 * a));
            if(a > 0) {
                return `x = ${result.toFixed(4)}`;
            }
            else {
                return "Infinite Solutions!";
            }
        }

        else {
            if(a > 0) {
                return "No Solutions!";
            }
            else {
                return "Infinite Solutions!";
            }
        }
    }

    /**
     * Supplementary function for cubic inequation.
     * @param {number} a 
     * @param {number} b 
     * @param {number} c 
     * @returns result. 
     */
    specific_quad_solving(a, b, c) {
        if(a==0) {
            if(b==0) {
                if(c==0) {
                    return null;
                }
                else {
                    return [];
                }
            }
            else {
                if(c==0) {
                    let result = 0;
                    return [result];
                }
                else {
                    let result = parseFloat(-c/b);
                    return [result];
                }
            }
        }

        let delta = parseFloat(Math.pow(b, 2) - 4*a*c);
        if(delta > 0) {
            let result1 = parseFloat((-b + Math.sqrt(delta)) / (2 * a));
            let result2 = parseFloat((-b - Math.sqrt(delta)) / (2 * a));
            return [result1, result2];
        }

        else if(delta == 0) {
            let result = parseFloat(-b / (2 * a));
            return [result];
        }

        else {
            return [];
        }
    }

    /**
     * Supplementary function for cubic inequation.
     * @param {number} a 
     * @param {number} b 
     * @param {number} c 
     * @param {number} d 
     * @returns result. 
     */
    specific_cubic_solving(a, b, c, d) {
         if(a==0) {
                return this.quadratic_solving(b, c, d);
            }

        let delta = Math.pow(b, 2) - 3*a*c;
        let k = parseFloat((9 * a * b * c - 2 * Math.pow(b, 3) - 27 * Math.pow(a, 2) * d) / (2 * Math.sqrt(Math.pow(Math.abs(delta), 3))));

        if(delta > 0) {
            if(Math.abs(k) <= 1) {
                let r = Math.acos(k);
                let result1 = parseFloat((2 * Math.sqrt(delta) * Math.cos(r / 3) - b)/ (3 * a));
                let result2 = parseFloat((2 * Math.sqrt(delta) * Math.cos((r / 3) - 2 * Math.PI / 3) - b) / (3 * a));
                let result3 = parseFloat((2 * Math.sqrt(delta) * Math.cos((r / 3) + 2 * Math.PI / 3) - b) / (3 * a));
                return [result1, result2, result3];
            }

            else if(Math.abs(k) > 1) {
                let result = parseFloat(((Math.sqrt(delta) * Math.abs(k)) / (3 * a * k)) * (Math.cbrt(Math.abs(k) + Math.sqrt(Math.pow(k, 2) - 1)) + Math.cbrt(Math.abs(k) - Math.sqrt(Math.pow(k, 2) - 1))) - (b / (3 * a)))
                return [result];
            }
        }

        else if(delta == 0) {
            let result = parseFloat((-b + Math.cbrt(Math.pow(b, 3) - 27 * Math.pow(a, 2) * d)) / (3 * a));
            return [result];
        }

        else {
            let result = parseFloat((Math.sqrt(Math.abs(delta)) / (3 * a)) * (Math.cbrt(k + Math.sqrt(Math.pow(k, 2) + 1)) + Math.cbrt(k - Math.sqrt(Math.pow(k, 2) + 1))) - (b / (3 * a)));
            return [result];
        }
    }

    /**
     * Cubic inequation solving (greater).
     * @param {number} a 
     * @param {number} b 
     * @param {number} c 
     * @param {number} d 
     * @returns result. 
     */
    cubic_greater(a, b, c, d) {
        if(a == 0) {
            return this.quad_greater(b, c, d);
        }

        let roots = this.specific_cubic_solving(a, b, c, d);
        if(roots == null || roots.length == 0) {
            if(a > 0) {
                return "Infinite Solutions!";
            }
            else {
                return "No Solutions!";
            }
        }

        roots.sort((x, y) => x - y);
        const f = (x) => a*Math.pow(x, 3) + b*Math.pow(x, 2) + c*x + d;

        let result = [];
        //3 cases of solutions: 1, 2, or 3 solutions.
        //Testing each interval of values.
        if(roots.length == 1) {
            let testing1 = roots[0] - 1;
            if(f(testing1) > 0) {
                result.push(`x < ${roots[0].toFixed(4)}`);
            }
            let testing2 = roots[0] + 1;
            if(f(testing2) > 0) {
                result.push(`x > ${roots[0].toFixed(4)}`);
            }
        }
        if(roots.length == 2) {
            let testing1 = f(roots[0] - 1) > 0;
            let testing2 = f(parseFloat((roots[0] + roots[1])/2)) > 0; 
            let testing3 = f(roots[1] + 1) > 0;
            if(testing1 && testing2 && !testing3) {
                result.push(`x < ${roots[0].toFixed(4)} OR ${roots[0].toFixed(4)} < x < ${roots[1].toFixed(4)}`);
            }

            else if(testing1 && !testing2 && !testing3) {
                result.push(`x < ${roots[0].toFixed(4)}`);
            }

            else if(!testing1 && !testing2 && testing3) {
                result.push(`x > ${roots[1].toFixed(4)}`);
            }

            else if(!testing1 && testing2 && testing3) {
                result.push(`${roots[0].toFixed(4)} < x < ${roots[1].toFixed(4)} OR x > ${roots[1].toFixed(4)}`);
            }
        }

        if(roots.length == 3) {
            let testing1 = roots[0] - 1;
            if(f(testing1) > 0) {
                result.push(`x < ${roots[0].toFixed(4)}`);
            }
            let testing2 = parseFloat((roots[0] + roots[1])/2); 
            if(f(testing2) > 0) {
                result.push(`${roots[0].toFixed(4)} < x < ${roots[1].toFixed(4)}`);
            }
            let testing3 = parseFloat((roots[1] + roots[2])/2);
            if(f(testing3) > 0) {
                result.push(`${roots[1].toFixed(4)} < x < ${roots[2].toFixed(4)}`);
            }
            let testing4 = roots[2] + 1;
            if(f(testing4) > 0) {
                result.push(`x > ${roots[2].toFixed(4)}`);
            }
        }
        return result.join(" OR ");
    }

    /**
     * Cubic inequation solving (less).
     * @param {number} a 
     * @param {number} b 
     * @param {number} c 
     * @param {number} d 
     * @returns result. 
     */
    cubic_less(a, b, c, d) {
        if(a == 0) {
            return this.quad_less(b, c, d);
        }

        let roots = this.specific_cubic_solving(a, b, c, d);
        if(roots == null || roots.length == 0) {
            if(a > 0) {
                return "No Solutions!";
            }
            else {
                return "Infinite Solutions!";
            }
        }

        roots.sort((x, y) => x - y);
        const f = (x) => a*Math.pow(x, 3) + b*Math.pow(x, 2) + c*x + d;

        let result = [];
        //3 cases of solutions: 1, 2, or 3 solutions.
        //Testing each interval of values.
        if(roots.length == 1) {
            let testing1 = roots[0] - 1;
            if(f(testing1) < 0) {
                result.push(`x < ${roots[0].toFixed(4)}`);
            }
            let testing2 = roots[0] + 1;
            if(f(testing2) < 0) {
                result.push(`x > ${roots[0].toFixed(4)}`);
            }
        }
        if(roots.length == 2) {
            let testing1 = f(roots[0] - 1) < 0;
            let testing2 = f(parseFloat((roots[0] + roots[1])/2)) < 0; 
            let testing3 = f(roots[1] + 1) < 0;
            if(testing1 && testing2 && !testing3) {
                result.push(`x < ${roots[0].toFixed(4)} OR ${roots[0].toFixed(4)} < x < ${roots[1].toFixed(4)}`);
            }

            else if(testing1 && !testing2 && !testing3) {
                result.push(`x < ${roots[0].toFixed(4)}`);
            }

            else if(!testing1 && !testing2 && testing3) {
                result.push(`x > ${roots[1].toFixed(4)}`);
            }

            else if(!testing1 && testing2 && testing3) {
                result.push(`${roots[0].toFixed(4)} < x < ${roots[1].toFixed(4)} OR x > ${roots[1].toFixed(4)}`);
            }
        }

        if(roots.length == 3) {
            let testing1 = roots[0] - 1;
            if(f(testing1) < 0) {
                result.push(`x < ${roots[0].toFixed(4)}`);
            }
            let testing2 = parseFloat((roots[0] + roots[1])/2); 
            if(f(testing2) < 0) {
                result.push(`${roots[0].toFixed(4)} < x < ${roots[1].toFixed(4)}`);
            }
            let testing3 = parseFloat((roots[1] + roots[2])/2);
            if(f(testing3) < 0) {
                result.push(`${roots[1].toFixed(4)} < x < ${roots[2].toFixed(4)}`);
            }
            let testing4 = roots[2] + 1;
            if(f(testing4) < 0) {
                result.push(`x > ${roots[2].toFixed(4)}`);
            }
        }
        return result.join(" OR ");
    }

    /**
     * Cubic inequation solving (greater or equal).
     * @param {number} a 
     * @param {number} b 
     * @param {number} c 
     * @param {number} d 
     * @returns result. 
     */
    cubic_greater_equal(a, b, c, d) {
        if(a == 0) {
            return this.quad_greater_equal(b, c, d);
        }

        let roots = this.specific_cubic_solving(a, b, c, d);
        if(roots == null || roots.length == 0) {
            if(a > 0) {
                return "Infinite Solutions!";
            }
            else {
                return "No Solutions!";
            }
        }

        roots.sort((x, y) => x - y);
        const f = (x) => a*Math.pow(x, 3) + b*Math.pow(x, 2) + c*x + d;

        let result = [];
        //3 cases of solutions: 1, 2, or 3 solutions.
        //Testing each interval of values.
        if(roots.length == 1) {
            let testing1 = roots[0] - 1;
            if(f(testing1) >= 0) {
                result.push(`x <= ${roots[0].toFixed(4)}`);
            }
            let testing2 = roots[0] + 1;
            if(f(testing2) >= 0) {
                result.push(`x >= ${roots[0].toFixed(4)}`);
            }
        }
        if(roots.length == 2) {
            let testing1 = f(roots[0] - 1) >= 0;
            let testing2 = f(parseFloat((roots[0] + roots[1])/2)) >= 0; 
            let testing3 = f(roots[1] + 1) >= 0;
            if(testing1 && testing2 && !testing3) {
                result.push(`x <= ${roots[1].toFixed(4)}`);
            }

            else if(testing1 && !testing2 && !testing3) {
                result.push(`x <= ${roots[0].toFixed(4)} OR x = ${roots[1].toFixed(4)}`);
            }

            else if(!testing1 && !testing2 && testing3) {
                result.push(`x >= ${roots[1].toFixed(4)} OR x = ${roots[0].toFixed(4)}`);
            }

            else if(!testing1 && testing2 && testing3) {
                result.push(`x >= ${roots[0].toFixed(4)}`);
            }
        }

        if(roots.length == 3) {
            let testing1 = roots[0] - 1;
            if(f(testing1) >= 0) {
                result.push(`x <= ${roots[0].toFixed(4)}`);
            }
            let testing2 = parseFloat((roots[0] + roots[1])/2); 
            if(f(testing2) >= 0) {
                result.push(`${roots[0].toFixed(4)} <= x <= ${roots[1].toFixed(4)}`);
            }
            let testing3 = parseFloat((roots[1] + roots[2])/2);
            if(f(testing3) >= 0) {
                result.push(`${roots[1].toFixed(4)} <= x <= ${roots[2].toFixed(4)}`);
            }
            let testing4 = roots[2] + 1;
            if(f(testing4) >= 0) {
                result.push(`x >= ${roots[2].toFixed(4)}`);
            }
        }
        return result.join(" OR ");
    }

    /**
     * Cubic inequation solving (less or equal).
     * @param {number} a 
     * @param {number} b 
     * @param {number} c 
     * @param {number} d 
     * @returns result. 
     */
    cubic_less_equal(a, b, c, d) {
        if(a == 0) {
            return this.quad_less(b, c, d);
        }

        let roots = this.specific_cubic_solving(a, b, c, d);
        if(roots == null || roots.length == 0) {
            if(a > 0) {
                return "No Solutions!";
            }
            else {
                return "Infinite Solutions!";
            }
        }

        roots.sort((x, y) => x - y);
        const f = (x) => a*Math.pow(x, 3) + b*Math.pow(x, 2) + c*x + d;

        let result = [];
        //3 cases of solutions: 1, 2, or 3 solutions.
        //Testing each interval of values.
        if(roots.length == 1) {
            let testing1 = roots[0] - 1;
            if(f(testing1) <= 0) {
                result.push(`x <= ${roots[0].toFixed(4)}`);
            }
            let testing2 = roots[0] + 1;
            if(f(testing2) <= 0) {
                result.push(`x >= ${roots[0].toFixed(4)}`);
            }
        }
        if(roots.length == 2) {
            let testing1 = f(roots[0] - 1) <= 0;
            let testing2 = f(parseFloat((roots[0] + roots[1])/2)) <= 0; 
            let testing3 = f(roots[1] + 1) <= 0;
            if(testing1 && testing2 && !testing3) {
                result.push(`x <= ${roots[1].toFixed(4)}`);
            }

            else if(testing1 && !testing2 && !testing3) {
                result.push(`x <= ${roots[0].toFixed(4)} OR x = ${roots[1].toFixed(4)}`);
            }

            else if(!testing1 && !testing2 && testing3) {
                result.push(`x >= ${roots[1].toFixed(4)} OR x = ${roots[0].toFixed(4)}`);
            }

            else if(!testing1 && testing2 && testing3) {
                result.push(`x >= ${roots[0].toFixed(4)}`);
            }
        }

        if(roots.length == 3) {
            let testing1 = roots[0] - 1;
            if(f(testing1) <= 0) {
                result.push(`x <= ${roots[0].toFixed(4)}`);
            }
            let testing2 = parseFloat((roots[0] + roots[1])/2); 
            if(f(testing2) <= 0) {
                result.push(`${roots[0].toFixed(4)} <= x <= ${roots[1].toFixed(4)}`);
            }
            let testing3 = parseFloat((roots[1] + roots[2])/2);
            if(f(testing3) <= 0) {
                result.push(`${roots[1].toFixed(4)} <= x <= ${roots[2].toFixed(4)}`);
            }
            let testing4 = roots[2] + 1;
            if(f(testing4) <= 0) {
                result.push(`x >= ${roots[2].toFixed(4)}`);
            }
        }
        return result.join(" OR ");
    }

}