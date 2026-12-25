function printInfo<T>(x: T): T {
  // T is the type parameter
  return x;
}
function printNo(n: number, defaultValue: number): [number, number] {
  // for numbers
  return [n, defaultValue];
}
function printAny(n: any, p: any): [any, any] {
  // return any type things
  return [n, p];
}
const number1 = printNo(23, 56);
const diiiddy = printAny(23, true);
const str = printInfo<string>("Hell");
console.log(str);
const num = printInfo<number>(53);
console.log(num);
console.log(number1);
console.log(diiiddy);
