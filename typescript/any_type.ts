let fuck: any = "Garage";
fuck = 23;
fuck = true;
console.log(fuck.toString());

// checks if fuck vairble is a string or not and if it is a string then it will return the string value of the variable `fuck`. In this case, since `fuck` is a boolean variable, it will return "true" as a string.
console.log(fuck);
console.log(typeof fuck); // this is used to check the type of the variable `fuck` at runtime, which will output "boolean" since `fuck` is a boolean variable.
// you can even call as a fucntion to the varaible of anytype and it will not give you any error because the type of the variable `fuck` is `any`, which means that it can hold any type of value, including functions. However, since `fuck` is currently holding a boolean value, calling it as a function will result in a runtime error.
