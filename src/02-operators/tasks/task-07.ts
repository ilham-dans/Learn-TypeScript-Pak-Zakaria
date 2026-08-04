/**
 * A hotel calculates a guest's payment based on the following information.
 * | Information          | Value  |
 * | -------------------- | ------ |
 * | Room Price per Night | 650000 |
 * | Nights Stayed        | 4      |
 * | Service Charge       | 120000 |
 * | Tax                  | 11%    |
 * | VIP Member           | Yes    |
 * 
 * Business Rules
 * - VIP guests receive a 12% room discount.
 * - Tax is calculated after the discount.
 * - Service charge is not discounted.
 * - The hotel also offers free breakfast if the guest stays at least 3 nights or is a VIP member.
 * 
 * The system must calculate:
 * - Room subtotal
 * - Discount
 * - Tax
 * - Final payment
 * - Whether the guest is eligible for free breakfast
 */

interface Hotel {
  roomPrice: number;
  nightsStayed: number;
  serviceCharge: number;
  tax: number;
  vipMember: boolean;
}

const guest: Hotel = {
  roomPrice: 650000,
  nightsStayed: 4,
  serviceCharge: 120000,
  tax: 11,
  vipMember: true,
};

const roomSubtotal = guest.roomPrice * guest.nightsStayed;

const discount =
  guest.vipMember ? roomSubtotal * 12 / 100 : 0;

const subtotalAfterDiscount = roomSubtotal - discount;

const tax = subtotalAfterDiscount * guest.tax / 100;

const finalPayment =
  subtotalAfterDiscount + tax + guest.serviceCharge;

const freeBreakfast =
  guest.nightsStayed >= 3 || guest.vipMember;

console.log("Room Subtotal :", roomSubtotal);
console.log("Discount :", discount);
console.log("Tax :", tax);
console.log("Final Payment :", finalPayment);
console.log("Free Breakfast :", freeBreakfast ? "Yes" : "No");