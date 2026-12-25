let myName: string = "Jhon Doe";
let myType: boolean = true;
let myAge: number = 45;
//myAge = "Huxman"; // This line will cause a TypeScript error because myAge is declared as a number type.
console.log(myName);
console.log(myAge);
console.log(myType);
// In type scripts all the thing is in same block so if you decleare a variable in one block or file and then name that smae thing in different block or file then it will give you an error because of the same name. So, you should keep in mind that TypeScript is a statically typed language, which means that once a variable is assigned a type, it cannot be reassigned to a different type. In this case, `myAge` was initially assigned a number value, and trying to assign a string to it will result in a TypeScript error.
