/**
 * An e-commerce platform is preparing a flash sale event. Before the discount calculation begins,
 * the system temporarily stores several pieces of information as individual variables.
 * A customer wants to purchase a Mechanical Keyboard RGB with the product code KBR-001.
 * The original price of the product is 850000 rupiahs,
 * and the flash sale offers a 25% discount. The customer plans to buy 2 keyboards.
 * Because the customer is a premium member, they are eligible for free shipping.
 * The current stock available in the warehouse is 18 units.
 *
 * Task:
 * 1. Identify every value that should become a variable. identifikasi entitas yang bisa jadi variabel
 * 2. Choose an appropriate variable name for each value. menamai entitas yang cocok untuk variabelnya
 * 3. Determine the correct data type. menentukan type data variabelnya
 * 4. Declare all variables in TypeScript.
 * 5. Display the product data using console.log.
 */
import { log } from "node:console";
import { Interface } from "node:readline";

//1 - 3
interface Customer {
  name: string;
  rank: string;
  transaction: Transaction;
}

interface Transaction {
  item: string;
  productCode: string | number;
  originalPrice: number;
  quantity: number;
  discount: number;
}

const Rama: Customer = {
  name: "Rama",
  rank: "Premium",
  transaction: {
    item: "Lenovo Legion",
    productCode: "LGN-025",
    originalPrice: 300,
    quantity: 1,
    discount: 25,
  },
};

const discPrice =
  Rama.transaction.originalPrice -
  (Rama.transaction.originalPrice * Rama.transaction.discount) / 100;

console.log(Rama);
console.log(discPrice);
