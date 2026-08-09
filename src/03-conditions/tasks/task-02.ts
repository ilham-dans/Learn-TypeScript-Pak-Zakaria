/**
 * A company evaluates employees every month.
 * If an employee's performance score is 80 or above, they receive a performance bonus.
 * Otherwise, they do not receive a bonus.
 * Employee information:
 * | Information       | Value         |
 * | ----------------- | ------------- |
 * | Employee Name     | Dimas Pratama |
 * | Performance Score | 78            |
 * 
 * Tasks:
 * 1. Declare the variables.
 * 2. Use an if...else statement.
 * 3. Display the evaluation result. If eligible will display "Bonus Approved", 
 * otherwise display "Bonus not approved"
 */

interface information{
    employeeName : string;
    peformanceScore : number;
}

const blabla:information={
    employeeName : "Dimas Pratama",
peformanceScore : 78,
}

if(blabla.peformanceScore >= 80){
    console.log("ur peformance is GOOD")
}else{console.log("YOUR PERFORMANCE IS BAD!!@$@")}

