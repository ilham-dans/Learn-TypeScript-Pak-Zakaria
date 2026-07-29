/**
 * A student can participate in the graduation ceremony only if all of the following conditions are met:
 * - Final score is at least 75
 * - Attendance is at least 90%
 * - All tuition fees have been paid
 * 
 * Today, the administration receives the following student information.
| Information  | Value |
| ------------ | ----- |
| Final Score  | 82    |
| Attendance   | 94    |
| Tuition Paid | Yes   |

 * Task: Store and display the result in a variable named "isEligible"

 */

interface isEligible{
    finalScore : number;
    attendance : number;
    tuitonPaid : boolean;
}

const rama : isEligible={
    finalScore : 82,
    attendance : 94,
    tuitonPaid : true,
}

if (rama.finalScore <= 75 && rama.attendance <= 90 && rama.tuitonPaid === true){
console.log("can participate")
}else{console.log("cant participate")}




