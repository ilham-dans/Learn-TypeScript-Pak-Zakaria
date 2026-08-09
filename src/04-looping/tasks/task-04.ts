/**
 * An online store wants to analyze today's sales transactions. 
 * Each transaction amount is stored in an array.
 * ---------------------------------
 * const sales = [
 * 125000,
 * 350000,
 * 78000,
 * 910000,
 * 150000,
 * 420000,
 * 275000,
 * 99000,
 * 640000,
 * 18000
 * ]
 * -------------------------------------
 * 
 * Student task in calculate:
 * 1. Total sales revenue
 * 2. Highest transaction
 * 3. Lowest transaction
 * 4. Number of transactions worth Rp300,000 or more
 * 5. Average transaction value
 */
const sales = [
  125000,
  350000,
  78000,
  910000,
  150000,
  420000,
  275000,
  99000,
  640000,
  18000
];

let totalSales = 0;
let highestTransaction = sales[0];
let lowestTransaction = sales[0];
let transaction300k = 0;

for (const sale of sales) {
  // Total sales
  totalSales += sale;

  // Highest transaction
  if (sale > highestTransaction) {
    highestTransaction = sale;
  }

  // Lowest transaction
  if (sale < lowestTransaction) {
    lowestTransaction = sale;
  }

  // Transaction Rp300,000 or more
  if (sale >= 300000) {
    transaction300k++;
  }
}

// Average transaction
const averageTransaction = totalSales / sales.length;

console.log(`Total sales: Rp${totalSales}`);
console.log(`Highest transaction: Rp${highestTransaction}`);
console.log(`Lowest transaction: Rp${lowestTransaction}`);
console.log(`Transactions >= Rp300,000: ${transaction300k}`);
console.log(`Average transaction: Rp${averageTransaction}`);