function reverse<T, U>(value1: T, vlaue2: U) {
  return [vlaue2, value1];
}
const reversed = reverse(20, 345);
console.log(reversed);
class Box<T> {
  private cont: T;
  constructor(initialContent: T) {
    this.cont = initialContent;
  }
  getCont(): T {
    return this.cont;
  }
  setNewCont(setCont: T): void {
    this.cont = setCont;
  }
}
const stringBox = new Box<string>("Meri King Fad do ");
console.log(stringBox.getCont());
