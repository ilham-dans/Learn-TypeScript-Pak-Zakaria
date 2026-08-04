/**
 * An internet café charges customers Rp8,000 per hour. 
 * Customers are billed for every started hour. If the total playing time exceeds 5 hours, they receive a 15% discount.
 * Today, a customer used a computer for:
 * 7 hours and 35 minutes
 * 
 * 
 * You need to determine:
 * - Total playing time in minutes
 * - Remaining minutes after full hours
 * - Total billed hours
 * - Total payment before discount
 * - Discount amount
 * - Final payment
 */

interface customer{
    hoursPlay: number;
    MinutePlay: number ;
}

const rama:customer={
    hoursPlay : 7,
    MinutePlay : 35,
}

const dscnt = 0.15;
const price = 8000;
const TotalMinutePlay = rama.hoursPlay * 60 + rama.MinutePlay;
console.log(rama.MinutePlay + rama.hoursPlay + TotalMinutePlay);
const totalBilledHours = Math.ceil(TotalMinutePlay % 60);
const totalBilledMinutes = totalBilledHours  % 60;
const remaingMinutes = totalBilledMinutes - TotalMinutePlay;
const paymentbfrDscnt = totalBilledHours * price;
const discountamnt = paymentbfrDscnt * dscnt;
const finalpymnt = paymentbfrDscnt - discountamnt;
console.log(finalpymnt);