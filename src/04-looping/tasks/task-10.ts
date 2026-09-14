/**
 * An LMS stores assignment submission information on array below.
 * Business Rules
 * - Students who do not submit automatically receive a score of 0.
 * - A passing score is 75.
 * - Submitted assignments with a score below 75 require revision.
 * 
 * Student Tasks using a loop for:
 * - Count students who submitted their assignment.
 * - Count students who did not submit.
 * - Count students who passed.
 * - Count students who must revise their assignment.
 * - Display the names of students who did not submit.
 * - Display the names of students who must revise.
 * - Calculate the class average score.
 */




const submissions = [
    { student: "Alya", submitted: true, score: 92 },
    { student: "Budi", submitted: false, score: 0 },
    { student: "Citra", submitted: true, score: 78 },
    { student: "Dimas", submitted: true, score: 65 },
    { student: "Eka", submitted: false, score: 0 },
    { student: "Fajar", submitted: true, score: 84 },
    { student: "Gita", submitted: true, score: 90 },
    { student: "Hana", submitted: true, score: 73 }
];

let countSubmittedStudent: number = 0;
let countUnsubmittedStudent: number = 0;
let countPassedStudent: number = 0;
let countFailedStudent: number = 0;
let totalsScore: number = 0;
let countOfStudent: number = submissions.length;

let unSubmittedName : string[] = []
let revissionName : string[] = []
// scanning array

for (let index = 0; index < countOfStudent; index++) {
  // check if student have submitted
  if(submissions[index].submitted){
      countSubmittedStudent++
}else {
  countUnsubmittedStudent++
}

// check passing score
if(submissions[index].score >=75){
  countPassedStudent++
}else{
  countFailedStudent++
  revissionName.push(
    submissions[index].student
  )
}
// increment total score
totalsScore += submissions[index].score

// display report
console.log(`Submitted Student: ${countSubmittedStudent}`)
console.log(`unSubmitted Student: ${countUnsubmittedStudent}`)
console.log(`Passed Student: ${countPassedStudent}`)
console.log(`Failed Student: ${countFailedStudent}`)
console.log(`Average Score: ${totalsScore}`)
}

console.log(`Student Who Not Submit Assignments: `);
console.log(unSubmittedName);

console.log(`Student Who Need Revise: `);
console.log(revissionName);

// let submittedCount = 0;
// let notSubmittedCount = 0;
// let passedCount = 0;
// let reviseCount = 0;
// let totalScore = 0;

// for (const submission of submissions) {
//   totalScore += submission.score;

//   if (submission.submitted === true) {
//     submittedCount++;

//     if (submission.score >= 75) {
//       passedCount++;
//     } else {
//       reviseCount++;
//       console.log(`Must revise: ${submission.student}`);
//     }
//   } else {
//     notSubmittedCount++;
//     console.log(`Did not submit: ${submission.student}`);
//   }
// }

// const averageScore = totalScore / submissions.length;

// console.log(`Submitted: ${submittedCount}`);
// console.log(`Did not submit: ${notSubmittedCount}`);
// console.log(`Passed: ${passedCount}`);
// console.log(`Must revise: ${reviseCount}`);
// console.log(`Class average: ${averageScore.toFixed(2)}`);