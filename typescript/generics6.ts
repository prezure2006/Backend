function filterArray<T>(array: T[], condition: (item: T) => boolean): T[] {
  return array.filter((item) => condition(item));
}
const numArr = [2, 3, 4, 6, 8, 46, 5, 48];
const evenNumber = filterArray<number>(numArr, (num) => num % 2 == 0);
console.log(evenNumber);
const oneDigit = filterArray<number>(numArr, (num) => num < 10);
console.log(oneDigit);
interface Fruit {
  name: string;
  color: string;
}
const fruitArr: Fruit[] = [
  { name: "Apple", color: "Red" },
  { name: "Mango", color: "Blue" },
  { name: "Kiwi", color: "Orange" },
];
const redFruit = filterArray<Fruit>(fruitArr, (f) => f.color == "Red");
console.log(redFruit);
