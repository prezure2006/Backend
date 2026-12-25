/// arrays are the things which is used to store multiple data of similar types
// In typescript these are typed means we can give what kind of vlaudes it can hold like compiled languages c++
const numberf: Array<number> = [1, 2, 3, 5, 6, 6, 7, 8, 4, 4, 4, 6];
numberf.push(5); // pushing values inside an array
console.log(numberf[5]);
const kin: number[] = [3, 3, 6, 78, 4];
console.log(kin[4]);
// multidimensional array => nested square bracket is used
const numberh: Array<Array<number>> = [
  [5, 3, 3, 3],
  [342, 24, 2],
];
console.log(numberh[1][2]);
