// Access modifier makes the member of the class accesible or not
// Public anyone can access
// private -- only inside the class
// Protected --  accessible inside the class or the subclasss
// code
class Student {
  protected first: String;
  protected lastName: String;
  constructor(first: String, lastName: String) {
    this.first = first;
    this.lastName = lastName;
  }
  getName() {
    return `${this.first} ${this.lastName}`;
  }
}
class Preprator extends Student {
  batch: String;
  percentile: String;
  constructor(
    first: String,
    lastName: String,
    batch: String,
    percentile: String,
  ) {
    super(first, lastName);
    this.first = first;
    this.lastName = this.lastName;
    this.batch = batch;
    this.percentile = percentile;
  }
  getInfo() {
    return `${this.first} ${this.lastName} ${this.batch} ${this.percentile}`;
  }
}
let p1 = new Student("Kunal", "Saha");
console.log(p1.getName());
let p3 = new Preprator("Surya", "Diddy", "@024", "99.99");
console.log(p3);
class MyClass {
  private _MyProperty: Number = 0;
  get myProperty(): Number {
    return this._MyProperty;
  }
  set myProperty(value: Number) {
    this._MyProperty = value;
  }
}
const myInstance = new MyClass();
console.log(myInstance.myProperty);
myInstance.myProperty = 89;
console.log(myInstance.myProperty);
