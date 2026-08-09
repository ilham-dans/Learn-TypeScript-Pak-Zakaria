/**
 * SMK Telkom Malang is preparing the graduation list for Grade 12 students. A student is eligible to graduate only if all of the following requirements are satisfied:

 * - Final score is at least 75
 * - Attendance is at least 90%
 * - All tuition fees have been paid
 * 
 * The administration received the following student information.
 * | Information  | Value      |
 * | ------------ | ---------- |
 * | Student Name | Alya Putri |
 * | Final Score  | 82         |
 * | Attendance   | 94         |
 * | Tuition Paid | Yes        |
 * 
 * Tasks:
 * 1. Declare all required variables.
 * 2. Implement the decision using an if statement.
 * 3. Display the appropriate message. if student meets all requirement, 
 * will be display "Congratulations! You are eligible to graduate.", 
 * otherwise display "You are not eligible to graduate."
 */

interface information{
    StudentName : string;
    finalScore : number;
    attendance : number;
    tuitionPaid : boolean;
}

const sakti:information={
    StudentName : "Alya Putri",
    finalScore : 82,
    attendance : 94,
    tuitionPaid : true,
}

if (sakti.finalScore >= 75 && sakti.attendance >= 90 && sakti.tuitionPaid == true ){
    console.log("u can participate in graduation")
}else {console.log("DO THE REQUIREMENT FIRST!!")};
