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
// TODO: other exercises
