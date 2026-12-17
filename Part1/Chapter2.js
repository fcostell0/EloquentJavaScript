// In JS bindings and variables are synonymous
// variables are defined with "let" keyword

let twentyFive = 5 * 5;

// Another way of defining variables
var string = "string";

// Constants
const greeting = "Hello";

// if statements
if (greeting === "Hello") {
	console.log("Hello");
} else {
	console.log("Goodbye");
}

// while loops

let i = 0;
while (i <= 10) {
	i += 1;
	console.log(i);
}

// do loops
// Similar to while loop but guarantees one iteration before checking the condition

let condition = false;

do {
	console.log("Condition!!!");
} while (condition);

// for loops
for (let i = 0; i < 10; i++){
	console.log(i);
}

// break statements, same as python
while (true){
	console.log("One print");
	break;
}

// switch
let branchCondition = "hot dog";

switch(branchCondition){
	case "cheeseburger":
		console.log("I really don't like the bracets mixed with colons here");
		break;
	case "hot dog":
		console.log("It's like python but weird");
		break;
}

// exercises
// triangle
let triangle_string = "";
for(let i = 0; i < 7; i++ ){
	triangle_string += "#";
	console.log(triangle_string);
}

// FizzBuzz
for(let i = 1; i < 101; i++){
	let mod_3 = i % 3;
	let mod_5 = i % 5;
	
	// shitty but whatever
	if (mod_3 == 0 && mod_5 == 0){
		console.log("FizzBuzz");
	} else if(mod_3 == 0){
		console.log("Fizz");
	} else if(mod_5 == 0){
		console.log("Buzz");
	} else {
		console.log(i);
	}
}

// Chessboard
let gridSize = 8;

for(let i = 0; i < gridSize + 1; i++){
	let lineStr = "";
	let alternate = i % 2;

	// also shitty but whatever
	
	for(let j = 0; j < gridSize + 1; j++){
		let mark = (j + alternate) % 2;

		if(mark == 0){
			lineStr += "#";
		} else {
			lineStr += " ";
		}
	}
	console.log(lineStr);
}

















