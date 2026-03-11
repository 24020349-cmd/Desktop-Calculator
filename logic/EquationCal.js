export default class EquationCal {
    constructor() {}
    
    /**
     * Quadratic function solving.
     * @param {number} a 
     * @param {number} b 
     * @param {number} c 
     * @returns result.
     */
    quadratic_solving(a, b, c) {
        //Special cases (when a, b, c = 0).
        if(a==0) {
            if(b==0) {
                if(c==0) {
                    return "Infinite Solutions";
                }
                else {
                    return "No solutions";
                }
            }
            else {
                if(c==0) {
                    let result = 0;
                    return `x = ${result.toFixed(4)}`;
                }
                else {
                    let result = parseFloat(-c/b);
                    return `x = ${result.toFixed(4)}`;
                }
            }
        }

        //Normal cases.
        let delta = parseFloat(Math.pow(b, 2) - 4*a*c);
        //3 cases of delta.
        if(delta > 0) {
            let result1 = parseFloat((-b + Math.sqrt(delta)) / (2 * a));
            let result2 = parseFloat((-b - Math.sqrt(delta)) / (2 * a));
            return `x1 = ${result1.toFixed(4)}; x2 = ${result2.toFixed(4)}`;
        }

        else if(delta == 0) {
            let result = parseFloat(-b / (2 * a));
            return `x = ${result.toFixed(4)}`;
        }

        else {
            return "No solutions!";
        }
    }

    /**
     * Cubic function solving.
     * @param {number} a 
     * @param {number} b 
     * @param {number} c 
     * @param {number} d 
     * @returns result.
     */
    cubic_solving(a, b, c, d) {
        //Special cases (when a, b, c, d = 0).
        if(a==0) {
            if(b==0) {
                if(c==0) {
                    if(d==0) {
                        return "Infinite solutions!"
                    }
                    else{
                        return "No solutions!"
                    }
                }
                else {
                    if(d==0) {
                        let result = 0;
                        return `x = ${result.toFixed(4)}`;
                    }
                    else {
                        result = parseFloat(-d/c);
                        return `x = ${result.toFixed(4)}`;
                    }
                }
            }
            else {
                return this.quadratic_solving(b, c, d);
            }
        }

        //Normal cases.
        let delta = Math.pow(b, 2) - 3*a*c;
        let k = parseFloat((9 * a * b * c - 2 * Math.pow(b, 3) - 27 * Math.pow(a, 2) * d) / (2 * Math.sqrt(Math.pow(Math.abs(delta), 3))));

        //3 cases of delta.
        if(delta > 0) {
            if(Math.abs(k) <= 1) {
                let r = Math.acos(k);
                let result1 = parseFloat((2 * Math.sqrt(delta) * Math.cos(r / 3) - b)/ (3 * a));
                let result2 = parseFloat((2 * Math.sqrt(delta) * Math.cos((r / 3) - 2 * Math.PI / 3) - b) / (3 * a));
                let result3 = parseFloat((2 * Math.sqrt(delta) * Math.cos((r / 3) + 2 * Math.PI / 3) - b) / (3 * a));
                return `x1 = ${result1.toFixed(4)}; x2 = ${result2.toFixed(4)}; x3 = ${result3.toFixed(4)}`;
            }

            else if(Math.abs(k) > 1) {
                let result = parseFloat(((Math.sqrt(delta) * Math.abs(k)) / (3 * a * k)) * (Math.cbrt(Math.abs(k) + Math.sqrt(Math.pow(k, 2) - 1)) + Math.cbrt(Math.abs(k) - Math.sqrt(Math.pow(k, 2) - 1))) - (b / (3 * a)))
                return `x = ${result.toFixed(4)}`;
            }
        }

        else if(delta == 0) {
            let result = parseFloat((-b + Math.cbrt(Math.pow(b, 3) - 27 * Math.pow(a, 2) * d)) / (3 * a));
            return `x = ${result.toFixed(4)}`;
        }

        else {
            let result = parseFloat((Math.sqrt(Math.abs(delta)) / (3 * a)) * (Math.cbrt(k + Math.sqrt(Math.pow(k, 2) + 1)) + Math.cbrt(k - Math.sqrt(Math.pow(k, 2) + 1))) - (b / (3 * a)));
            return `x = ${result.toFixed(4)}`;
        }
    }

    /**
     * System of 2 equations solving.
     * @param {number} a 
     * @param {number} b 
     * @param {number} c 
     * @param {number} d 
     * @param {number} e 
     * @param {number} f 
     * @returns result.
     */
    two_sys_equation(a, b, c, d, e, f) { 
        let slope1 = parseFloat(-a / b);
        let slope2 = parseFloat(-d / e);
        let y1_intercept = parseFloat(c / b);
        let y2_intercept = parseFloat(f / e);
        if(slope1 == slope2 && y1_intercept != y2_intercept) {
            return "No solutions!";
        }
        else if(slope1 == slope2 && y1_intercept == y2_intercept) {
            return "Infinite solutions!";
        }
        else {
            let x = parseFloat((b * f - e * c) / (d * b - e * a));
            let y = parseFloat((c - a * x) / b);
            return `x = ${x.toFixed(4)}; y = ${y.toFixed(4)}`;
        }
    }

    /**
     * Calculate the determinant of a 2x2 matrix.
     * @param {number} m11 
     * @param {number} m12 
     * @param {number} m21 
     * @param {number} m22 
     * @returns determinant.
     */
    calDet2(m11, m12, m21, m22) {
        return (m11)*(m22) - (m12) * (m21);
    }

    /**
     * Calculate the determinant of a 3x3 matrix.
     * @param {number} m11 
     * @param {number} m12 
     * @param {number} m13 
     * @param {number} m21 
     * @param {number} m22 
     * @param {number} m23 
     * @param {number} m31 
     * @param {number} m32 
     * @param {number} m33 
     * @returns determinants.
     */
    calDet3(m11, m12, m13, m21, m22, m23, m31, m32, m33) {
        return (m11) * Math.pow(-1, 2) * this.calDet2(m22, m23, m32, m33) + (m12) * Math.pow(-1, 3) * this.calDet2(m21, m23, m31, m33) + (m13) * Math.pow(-1, 4) * this.calDet2(m21, m22, m31, m32);
    }

    /**
     * System of 3 equations solving.
     * @param {number} a 
     * @param {number} b 
     * @param {number} c 
     * @param {number} d 
     * @param {number} e 
     * @param {number} f 
     * @param {number} g 
     * @param {number} h 
     * @param {number} k 
     * @param {number} i 
     * @param {number} j 
     * @param {number} m 
     * @returns 
     */
    three_sys_equation(a, b, c, d, e, f, g, h, k, i, j, m) {
        const det = this.calDet3(a, b, c, e, f, g, k, i, j);
        //When the determinant = 0, there is no solutions.
        if(det == 0) {
            return "No Solution!"
        }

        //When the determinant is not 0, using Cramer rule to solve.
        const det1 = this.calDet3(d, b, c, h, f, g, m, i, j);
        const det2 = this.calDet3(a, d, c, e, h, g, k, m, j);
        const det3 = this.calDet3(a, b, d, e, f, h, k, i, m);

        let x = parseFloat(det1 / det);
        let y = parseFloat(det2 / det);
        let z = parseFloat(det3 / det);
        return `x = ${x.toFixed(4)}; y = ${y.toFixed(4)}; z = ${z.toFixed(4)}`;
    }
}