// Never is a keyword
//use to annotate that the function will not reutrn anything
// certain code paths should
// x=throwErr be reached

//where we use it
// a fucntion that always thorws error
// a function that always has a infinite loop
// a  fucntion that can never have a value
function throwErr(msg: string): never {
  throw new Error(msg);
}
console.log(throwErr("I am cooked"));
let x: never;

//x = throwErr; // this will caude a compile time error bcz the fucntion never returns something
