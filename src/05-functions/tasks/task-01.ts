/**
 * A teacher wants to calculate students' final grades automatically. Instead of writing the same formula multiple times, the teacher asks the developer to create a reusable function.
 * The final grade is calculated using the following formula:
 * - Assignment: 30%
 * - Midterm Exam: 30%
 * - Final Exam: 40%
 * 
 * Three students have the following scores:
 * | Student | Assignment | Midterm | Final |
 * | ------- | ---------: | ------: | ----: |
 * | Alya    |         85 |      80 |    92 |
 * | Budi    |         78 |      75 |    81 |
 * | Citra   |         90 |      88 |    95 |
 * 
 * The function should return the calculated final grade.
 * Student Tasks:
 * 1. Create a function named calculateFinalGrade.
 * 2. The function must receive:
 *  - assignment score
 *  - midterm score
 *  - final exam score
 * 3. Return the final grade.
 * 4. Call the function for each student.
 * 5. Display every student's final grade.

*/

interface Finalgrades{
    assignments : number;
    midtermExam : number;
    finalExam : number;
}

const Alya:Finalgrades={
    assignments : 85,
    midtermExam : 80,
    finalExam : 92,
}

const Budi:Finalgrades={
    assignments : 78,
    midtermExam : 75,
    finalExam : 81,
}

const Citra:Finalgrades={
    assignments : 90,
    midtermExam : 88,
    finalExam : 95,
}

function calculateFinalGrade(assignments: number, midtermExam: number ,finalExam : number ): number {
    const totalAssignment = assignments * 0.3 + midtermExam * 0.3 + finalExam * 0.4; 
    return totalAssignment;
}

const nilaiAlya = calculateFinalGrade(Alya.assignments, Alya.midtermExam, Alya.finalExam);
const nilaiBudi = calculateFinalGrade(Budi.assignments, Budi.midtermExam, Budi.finalExam);
const nilaiCitra = calculateFinalGrade(Citra.assignments, Citra.midtermExam, Citra.finalExam);

console.log("Nilai akhir Alya:", nilaiAlya);
console.log("Nilai akhir Budi:", nilaiBudi);
console.log("Nilai akhir Citra:", nilaiCitra);
