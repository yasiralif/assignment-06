What is the difference between var, let, and const?
Ans: 
     var-Can be re-declared and updated.
Ex:  var alif=2;
let-Can be updated but cannot be re-declared in the same scope.
Ex:  let alif=2; alif=3;
   const -Cannot be re-declared or updated And  Must be assigned a value at the time of declaration.
Ex: const alif=2; 


What is the difference between map(), forEach(), and filter()?
Ans:  map(): Runs a function for each element and returns a new array
Ex: const numbers = [ 2, 3, 40, 5];
  forEach(): Runs a function for each element but does not return a new array.
Ex: const doubled = numbers.map(n => n * 2);const doubled = numbers.map(n => n * 2);
      filter(): Filters elements based on a condition and returns a new array.
Ex:const evens = numbers.filter(n => n % 2 === 0);

What are arrow functions in ES6?
Ans : Short syntax for writing a function; does not have its own this, arguments, super, or new.target; typically used in callbacks or array method.
ex:const addArrow = (a, b) => a + b;
How does destructuring assignment work in ES6?
Ans :An easy way to extract values from an Array or Object into separate variables.
ex:const alif = [40, 20, 30];
const [x, y] = alif;
Explain template literals in ES6. How are they different from string concatenation?
Ans :Strings are written with backticks (``); support multi-line strings and string interpolation (${expression}); much more readable than string concatenation.
Ex:const name = "Alif";
const age = 21;
const message = `Hello, my name is ${name} and I am ${age} years old.`;






     





