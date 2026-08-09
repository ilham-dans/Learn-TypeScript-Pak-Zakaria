/**
 * An Internet Service Provider recommends an internet package based on the customer's monthly data usage.
 * Business Rules
 * | Monthly Usage    | Recommended Package |
 * | ---------------- | ------------------- |
 * | Less than 50 GB  | Basic               |
 * | 50–150 GB        | Standard            |
 * | More than 150 GB | Premium             |
 * 
 * Today's customer has used:
 * | Information   | Value        |
 * | ------------- | ------------ |
 * | Customer Name | Raka Saputra |
 * | Monthly Usage | 124 GB       |
 * 
 * Tasks:
 * 1. Declare all variables.
 * 2. Implement the business rules using if...else if...else.
 * 3. Display the recommended package.
 */

interface information {
    customerName: string;
    MonthlyUsage: number;
}

const blabla: information = {
    customerName: "Raka Saputra",
    MonthlyUsage: 124,
}

if (blabla.MonthlyUsage < 50) { console.log("ur recommend package is basic") }
else if (blabla.MonthlyUsage >= 50 && blabla.MonthlyUsage <= 150) {
     console.log("ur recommend package is standarc")
     }
else if (blabla.MonthlyUsage >150){
    console.log("ur recommend package is premium")
}
else { console.log("what is this??!!") };
