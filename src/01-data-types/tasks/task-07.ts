/**
 * An online learning platform allows students to register for programming courses.
 * Every registration stores information about both the student and the selected course.
 * Student information includes student ID, full name, and grade level.
 * Course information includes the course ID, course title, instructor name,
 * and total learning hours. Finally, the registration also records the registration date and whether the payment has been completed.
 *
 * Task:
 * 1. Define a proper type for the registration information.
 * 2. Implement a type that you defined on 3 registration data.
 *
 * display the registration data using console.log.
 */

interface Registration {
  student: Student;
  course: Course;
  registrationDate: Date;
  paymentCompleted: boolean;
}

interface Student {
  studentID: string;
  fullName: string;
  gradeLevel: string;
}

interface Course {
  courseID: string;
  courseTitle: string;
  instructorName: string;
  totalLearningHours: number;
}

const registration1: Registration = {
  student: {
    studentID: "ST001",
    fullName: "Tom Evans",
    gradeLevel: "Grade 12",
  },
  course: {
    courseID: "CS101",
    courseTitle: "TypeScript Fundamentals",
    instructorName: "James Anderson",
    totalLearningHours: 40,
  },
  registrationDate: new Date("2026-07-26"),
  paymentCompleted: true,
};

const registration2: Registration = {
  student: {
    studentID: "ST002",
    fullName: "Andres Joshua Terran",
    gradeLevel: "Grade 11",
  },
  course: {
    courseID: "WD201",
    courseTitle: "Web Development",
    instructorName: "Sarah Johnson",
    totalLearningHours: 60,
  },
  registrationDate: new Date("2026-07-27"),
  paymentCompleted: false,
};

const registration3: Registration = {
  student: {
    studentID: "ST003",
    fullName: "Michael Olise",
    gradeLevel: "Grade 12",
  },
  course: {
    courseID: "DB301",
    courseTitle: "Database Management",
    instructorName: "David Wilson",
    totalLearningHours: 50,
  },
  registrationDate: new Date("2026-07-28"),
  paymentCompleted: true,
};

console.log(registration1);
console.log(registration2);
console.log(registration3);
