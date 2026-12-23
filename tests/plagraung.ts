const retries: number = 5; // Що показує VS Code?
const user = { email: "john@test.com" };
console.log(user.email); // Що показує VS Code?


function getTimeout(seconds: number): number {
  return seconds * 1000;  // Hint: look at the return type
}

const config = { baseURL: "https://staging.example.com" }; 
console.log(config.baseURL);  // Hint: case matters

function printName(name: string) {
  console.log(name);
}
const userName: string | undefined = undefined;
if (userName) {
  printName(userName);  // Hint: what if userName is undefined?
}

type Product = {
  name: string;
  price: number;
  inStock: boolean;
};

const productOne: Product = { name: "Notebook", price: 4.99, inStock: true };
const productTwo: Product = { name: "Pen", price: 1.49, inStock: false };

function formatPrice(price: number): string {
  return `$${price}`;
}
