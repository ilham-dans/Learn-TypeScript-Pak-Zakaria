/**
 * An online store is processing a customer's shopping cart.
 * The customer purchased:
 * 
 * | Product             |  Price | Quantity |
 * | ------------------- | -----: | -------: |
 * | Mechanical Keyboard | 850000 |        1 |
 * | Wireless Mouse      | 275000 |        2 |
 * | Mouse Pad           | 120000 |        1 |
 * 
 * Business Rules:
 * - Customers receive 10% discount if the total purchase exceeds Rp1,000,000.
 * - Only Premium members receive free shipping.
 * - Every purchased product increases the total item counter.
 * 
 * Additional Information: Current customer is Premium member.
 * 
 * Task:
 *  - Calculate subtotal.
 *  - Count the total purchased items using an increment operator.
 *  - Determine whether a discount should be applied.
 *  - Calculate the final payment.

 */

interface Customers {
  role: string;
  name: string;
  product: Product[];
}

interface Product {
  productName: string;
  price: number;
  quantity: number;
}

const discount = 10;

const sakti: Customers = {
  role: "Premium",
  name: "Sakti",
  product: [
    {
      productName: "Mechanical Keyboard",
      price: 850000,
      quantity: 1,
    },
    {
      productName: "Wireless Mouse",
      price: 275000,
      quantity: 2,
    },
    {
      productName: "Mouse Pad",
      price: 120000,
      quantity: 1,
    },
  ],
};

let subtotal = 0;
for (const item of sakti.product) {
  subtotal += item.price * item.quantity;
}

//console.log(subtotal);

const discSub = subtotal >= 100000 ? (subtotal * discount) / 100 : 0;

const finalPayment = subtotal - discSub;

console.log("Total Cost is:",finalPayment);
