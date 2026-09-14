/**
 * The HR department wants to display bonus notifications for employees.
 * Business Rules
 *  - Performance score ≥ 85 → Bonus Approved
 *  - Otherwise → Bonus Not Approved
 * Employee data:
 * | Employee       | Score |
 * | ---------------| ----- |
 * | John Cena      |    92 |
 * | Undertaker     |    76 |
 * | Rey Mysterio   |    88 |
 * 
 * Instead of repeating the decision logic, the HR department wants a reusable function.
 * The function should display the notification directly and does not return any value.
 * 
 * Student Tasks:
 * 1. Create a function named showBonusStatus.
 * 2. The function receives:
 *  - employee name
 *  - performance score
 * 3. Display the bonus result inside the function.
 * 4. Call the function for every employee.
 */


interface Employee {
  name: string;
  score: number;
}

const JohnCena: Employee = {
  name: "John Cena",
  score: 92,
};

const Undertaker: Employee = {
  name: "Undertaker",
  score: 76,
};

const ReyMysterio: Employee = {
  name: "Rey Mysterio",
  score: 88,
};

function showBonusStatus(name: string, score: number): void {
  if (score >= 85) {
    console.log(`${name}: Bonus Approved`);
  } else {
    console.log(`${name}: Bonus Not Approved`);
  }
}

showBonusStatus(JohnCena.name, JohnCena.score);
showBonusStatus(Undertaker.name, Undertaker.score);
showBonusStatus(ReyMysterio.name, ReyMysterio.score);

//run
// npm run example src/01-data-types/tasks/task-04.ts



// interface Employee{
//     name : string;
//     score : number;
// }

// const JohnCena:Employee={
//     name : "John Cena",
//     score : 92,
// }

// const Undertaker:Employee={
//     name : "Undertaker",
//     score : 76,
// }

// const ReyMysterio:Employee={
//     name : "Rey Mysterio ",
//     score : 88,
// }

// function calculatePerformanceScore(Score : number): string {
//     const performanceScore = Score >= 85 ? "Bonnus Approved" : "Not Approved"; 
//     return performanceScore;
// }

// const bonusJohn = performanceScore(JohnCena.score);
// const bonusUndertaker = performanceScore(Undertaker.score);
// const bonusRey = performanceScore(ReyMysterio.score);

console.log("Bonus John:", );
console.log("Bonus Undertaker:", );
console.log("Bonus Rey Mysterio:",  );








