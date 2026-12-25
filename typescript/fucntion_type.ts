const hiya = (name: string): string => {
  return `Hello ${name}`;
};
console.log(hiya("Ishan Ali"));
console.log(hiya("Ishan Ali").toUpperCase()); // this is used to convert the string value of the variable `hiya` to uppercase. In this case, it will return "HELLO ISHAN ALI" as a string.
//console.log(hiya(56)); // this is a error and you should keep in mind that TypeScript is a statically typed language, which means that once a variable is assigned a type, it cannot be reassigned to a different type. In this case, `hiya` was initially assigned a string value, and trying to assign a number to it will result in a TypeScript error.
function add(a: number, b: number): number {
  return a + b;
}

console.log(add(5, 10));
const fuka = (king: number, lung: number): number => {
  return (king + lung) / 2;
};
console.log(fuka(5, 10));
