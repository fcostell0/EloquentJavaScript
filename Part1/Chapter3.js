
// defining a function
const square = function(x) {
	return x * x;
}

// let and const variables: local variables 
// var: global within a function

// another way to define a function
let print = function(x) {
	console.log(x);
};
print("Hello world");


// Declared functions in javascript are interpreted at the start of the program, allowing you to declare functions
// after calling them.

// Another way. No semicolon required
function coolFunction() {
	console.log("Cool function !!!")
}

// Third way. Why are there three ways to define functions

// Name => parameters => code
const rountTo = (n, step) => {
	let remainder = n % step;
	return n - remainder + (remainder < step / 2 ? 0: step)
};

// JS lets you overload function parameters without telling you for some reason
function triple(x) {
	return 3 * x;
}

// This will return 9. Why
console.log(triple(3, "cat", "dog", true));


// This is inverted too. You can pass one parameter to a function with 3 parameters and JS will say nothing. Are you fucking kidding me
function add(a, b){
	return a + b;
}
console.log(add(10)); // Returns 10. Why.

// TODO: Finish 3

















