/**
 * A smart home monitors electricity usage every day.
 * Today's information:
 * | Information               | Value |
 * | ------------------------- | ----- |
 * | Previous Meter            | 25640 |
 * | Current Meter             | 25892 |
 * | Electricity Price per kWh | 1650  |
 * | Solar Panel Installed     | Yes   |
 * | Energy Saving Mode        | No    |
 * 
 * Business Rules
 * - Electricity usage is calculated from the meter difference.
 * - Houses with solar panels receive a 20% discount.
 * - Houses receive an additional 5% discount if Energy Saving Mode is enabled.
 * - A house qualifies for the Green Energy Program only if:
 *      - Solar panel is installed
 *      - Energy consumption is below 300 kWh
 *      - Energy Saving Mode is enabled
 * 
 * The system must calculate:
 * - Total energy consumption
 * - Electricity bill
 * - Final bill
 * - Green Energy Program eligibility
 */

interface SmartHome {
  previousMeter: number;
  currentMeter: number;
  electricityPrice: number;
  solarPanelInstalled: boolean;
  energySavingMode: boolean;
}

const home: SmartHome = {
  previousMeter: 25640,
  currentMeter: 25892,
  electricityPrice: 1650,
  solarPanelInstalled: true,
  energySavingMode: false,
};

const totalConsumption = home.currentMeter - home.previousMeter;

const electricityBill = totalConsumption * home.electricityPrice;

let discount = 0;

if (home.solarPanelInstalled) {
  discount += electricityBill * 20 / 100;
}

if (home.energySavingMode) {
  discount += electricityBill * 5 / 100;
}

const finalBill = electricityBill - discount;

const greenEnergyProgram =
  home.solarPanelInstalled &&
  totalConsumption < 300 &&
  home.energySavingMode;

console.log("Total Energy Consumption :", totalConsumption, "kWh");
console.log("Electricity Bill :", electricityBill);
console.log("Discount :", discount);
console.log("Final Bill :", finalBill);
console.log(
  "Green Energy Program :",
  greenEnergyProgram ? "Eligible" : "Not Eligible"
);