/**
 * A hospital emergency department must determine the priority level of every arriving patient.
 * The hospital follows these rules:
 * 1. If the patient's condition is critical, they are immediately assigned to the Emergency Room.
 * 2. Otherwise, if the patient has an appointment:
 *  - Elderly patients (age ≥ 60) receive Priority Queue.
 *  - Other patients receive Regular Queue.
 * 3. Otherwise:
 *  - Patients with health insurance are assigned to the Insurance Registration Counter.
 *  - Patients without insurance are assigned to the General Registration Counter.
 * 
 * Today's patient information:
 * | Information        | Value      |
 * | ------------------ | ---------- |
 * | Patient Name       | Siti Rahma |
 * | Critical Condition | No         |
 * | Has Appointment    | Yes        |
 * | Age                | 67         |
 * | Has Insurance      | Yes        |
 * 
 * Tasks: 
 * 1. Declare all required variables.
 * 2. Implement the hospital workflow using conditional statements.
 * 3. Display the patient's destination.
 */
interface Patient {
  patientName: string;
  criticalCondition: boolean;
  hasAppointment: boolean;
  age: number;
  hasInsurance: boolean;
}

const patient: Patient = {
  patientName: "Siti Rahma",
  criticalCondition: false,
  hasAppointment: true,
  age: 67,
  hasInsurance: true,
};

if (patient.criticalCondition === true) {
  console.log("Emergency Room");
} else if (patient.hasAppointment === true) {
  if (patient.age >= 60) {
    console.log("Priority Queue");
  } else {
    console.log("Regular Queue");
  }
} else {
  if (patient.hasInsurance === true) {
    console.log("Insurance Registration Counter");
  } else {
    console.log("General Registration Counter");
  }
}