// Number type in JS, 64 bits
let number = 13;

// Note: JS uses camel case for variable names
let bigNumber = 2e13;

// Infinity in JS
let x = Infinity;

// Strings
let text = "Hello there";
// JS supports backticks to mark strings for some reason

// Basic string concatenation
let concatenatedText = "Hello" + "there";
console.log(concatenatedText);

// "typeof" operator returns the type of a value
console.log(typeof 4.5);
// Example of a "unary" operator - takes one input

// Booleans
console.log(3 > 2);
// returns "true", bools lowercase here

// String comparison, handled by unicode values
console.log("Aardvark" < "Zoroaster");


// Logical operators

// and
console.log(true && false);

// or
console.log(true || false);

// not
console.log(!true);

// Conditional operator
let a = true;
console.log(a ? 1 : 2);
// Essentially a one-line if statement. Operator resolves to 1 when a is true, 2 otherwise.


// Type coercion
// JS lets you do stupid bullshit with incorrect operators by coercing the types of affected values. Ex:
console.log(8 * null);

// || and && have their own way of handling values of different types
// || returns the value to its left when truthy, returns the value on its right otherwise

console.log(null || "user");
// Null is not truthy, prints user

console.log("Agnes" || "user"); // Both truthy, defaults to left

// ?? operator returns value on right if the left is null or undefined
console.log(0 ?? 100); // Prints 0
console.log(null ?? 100);
