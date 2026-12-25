// Type safe object oriented programming in javascript
// Read Only to make variables only readable

class Person {
  readonly name: String;

  readonly age: Number;
  constructor(name: String, age: Number) {
    this.name = name;
    this.age = age;
  }
}
const titu = new Person("Titu", 6);
console.log(titu.name);
console.log(titu.age);
// titu.name = "Diddy"; not allowed bcz of read only
