/**
 * An online marketplace sells thousands of products every day. 
 * To display complete product information, the system stores a product code, product name, selling price, 
 * stock quantity, product weight, average customer rating, and whether the product is currently discounted.
 * 
 * Task:
 * 1. Define a proper type for the product information.
 * 2. Implement a type that you defined on 3 products data.
 * 
 * display the product data using console.log.
 */

interface Makretplace{
    product : Product;
}

interface Product{
    productCode : number;
    productName : string;
    originalPrice : number;
    stockQuantity : number;
    productWeight : string;
    averageRating : number;
    discount : string;
}

interface Product {
    productCode: number;
    productName: string;
    originalPrice: number;
    stockQuantity: number;
    productWeight: string;
    averageRating: number;
    discount: string;
}

const product1: Makretplace = {
    product: {
        productCode: 1001,
        productName: "EJ Sport Energy Gel",
        originalPrice: 35000,
        stockQuantity: 120,
        productWeight: "40 g",
        averageRating: 4.8,
        discount: "Yes",
    },
};

const product2: Makretplace = {
    product: {
        productCode: 1002,
        productName: "HOKA Speedgoat 7",
        originalPrice: 2899000,
        stockQuantity: 25,
        productWeight: "620 g (pair)",
        averageRating: 4.9,
        discount: "No",
    },
};

const product3: Makretplace = {
    product: {
        productCode: 1003,
        productName: "LEKI Carbon Trekking Pole",
        originalPrice: 2450000,
        stockQuantity: 40,
        productWeight: "230 g",
        averageRating: 4.7,
        discount: "Yes",
    },
};

console.log(product1);
console.log(product2);
console.log(product3);