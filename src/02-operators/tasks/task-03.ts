/**
 * A company pays employees based on their monthly salary and overtime hours.
 * Employee Information:
 * | Information    | Value   |
 * | -------------- | ------- |
 * | Employee Name  | Dimas   |
 * | Basic Salary   | 5000000 |
 * | Overtime Hours | 12      |
 * | Overtime Rate  | 50000   |
 *
 * 
 * The company has the following policy:
 * Employees who work more than 10 overtime hours receive an additional Rp300,000 performance bonus.
 * Otherwise, no bonus is given.
 * You need to calculatea and display:
 * - Overtime pay
 * - Bonus
 * - Final salary
 */

interface employeesalaryInformation{
    employeeName : string;
    basicSalary : number;
    overtimeHours : number;
    overtimeRate : number;
}

const Bonus = 300000;


const rama : employeesalaryInformation={
    employeeName : "rama",
    basicSalary : 5000000,
    overtimeHours : 12,
    overtimeRate : 50000,
}

const overtimePay = rama.overtimeHours * rama.overtimeRate;
const bonus = rama.overtimeHours >=10 ? Bonus : 0;

const finalSalary = rama.basicSalary + overtimePay + bonus;
console.log(finalSalary);
