interface Person {
  firstName: string;
  lastName: string;
  age: number;
} // Interface for a fucntion
interface MathOperation {
  (x: number, y: number): number;
}
// interface usage
const add: MathOperation = (a, b) => {
  return a + b;
};
console.log(add(2, 4));
