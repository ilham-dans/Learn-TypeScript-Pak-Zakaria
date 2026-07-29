/**
 * The school cafeteria sells lunch packages to students. Today, Raka purchased 3 fried rice meals, each costing Rp18,000, and 2 bottles of mineral water, each costing Rp5,000. Because he is a member of the student council, he received a Rp10,000 discount.
 * The cashier wants to calculate:
 *  - Total price of fried rice
 *  - Total price of drinks
 *  - Total price before discount
 *  - Final amount to be paid
 *
 * Task:
 * 1. Use operators to calculate:
 *  - Total food price
 *  - Total drink price
 *  - Grand total
 *  - Final payment
 * 2. Display the calculation results.
 */

import { log } from "node:console";

interface Product {
  name: string;
  price: number;
  quantity: number;
  
}

let discount : number;
const disc={
    discount : 10.000};

const product: Product[] = [
  { name: "fried rice", price: 18.0, quantity: 3 },
  { name: "Mineral Water", price: 5.0 , quantity:2},
];

let grandtotal = 0;

for(const Product of product){
  const priceTotal = Product.price * Product.quantity;

grandtotal =+ priceTotal;
}

grandtotal - disc.discount;

console.log(grandtotal);