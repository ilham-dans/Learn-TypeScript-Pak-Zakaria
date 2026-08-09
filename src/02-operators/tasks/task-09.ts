/**
 * An online marketplace wants to calculate the customer's final payment and reward points after checkout.
 * The customer purchases the following items:
 * | Product             |  Price | Quantity |
 * | ------------------- | -----: | -------: |
 * | Mechanical Keyboard | 850000 |        1 |
 * | Wireless Mouse      | 275000 |        2 |
 * | Monitor Stand       | 420000 |        1 |
 * 
 * Customer Information:
 * | Information       | Value                            |
 * | ----------------- | -------------------------------- |
 * | Voucher Value     | 100000                           |
 * | Premium Member    | Yes                              |
 * | Reward Point Rate | 1 point for every Rp50,000 spent |
 * 
 * Business Rules:
 * - Premium members receive 10% discount.
 * - Voucher is deducted after the membership discount.
 * - Reward points are calculated from the final payment before tax.
 * - VAT is 11%.
 * - Free shipping is available if:
 * - Premium member OR
 * - Final payment before tax exceeds Rp1,500,000.
 * 
 * The checkout system must calculate:
 * - Product subtotal
 * - Membership discount
 * - Voucher deduction
 * - Payment before tax
 * - VAT
 * - Final payment
 * - Reward points
 * - Free shipping eligibility

 */

const products = [
  { productName: "Mechanical Keyboard", price: 850000, quantity: 1 },
  { productName: "Wireless Mouse", price: 275000, quantity: 2 },
  { productName: "Monitor Stand", price: 420000, quantity: 1 }
];

const voucherValue = 100000;
const premiumMember = true;
const rewardPointRate = 50000;
const vatRate = 0.11;

let productSubtotal = 0;

for (const product of products) {
  productSubtotal += product.price * product.quantity;
}

// Membership discount
let membershipDiscount = 0;

if (premiumMember === true) {
  membershipDiscount = productSubtotal * 0.10;
}

// Voucher deduction
const voucherDeduction = voucherValue;

// Payment before tax
const paymentBeforeTax =
  productSubtotal - membershipDiscount - voucherDeduction;

// VAT
const vat = paymentBeforeTax * vatRate;

// Final payment
const finalPayment = paymentBeforeTax + vat;

// Reward points
const rewardPoints = Math.floor(paymentBeforeTax / rewardPointRate);

// Free shipping
const freeShipping =
  premiumMember === true || paymentBeforeTax > 1500000;

console.log(`Product Subtotal: Rp${productSubtotal}`);
console.log(`Membership Discount: Rp${membershipDiscount}`);
console.log(`Voucher Deduction: Rp${voucherDeduction}`);
console.log(`Payment Before Tax: Rp${paymentBeforeTax}`);
console.log(`VAT: Rp${vat}`);
console.log(`Final Payment: Rp${finalPayment}`);
console.log(`Reward Points: ${rewardPoints}`);
console.log(`Free Shipping: ${freeShipping}`);