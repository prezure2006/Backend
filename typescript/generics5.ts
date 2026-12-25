function getRandomKeyValue<t>(obj: { [key: string]: t }): {
  key: string;
  value: t;
} {
  const keys = Object.keys(obj);
  const randKey = keys[Math.floor(Math.random() * keys.length)];
  return { key: randKey, value: obj[randKey] };
}
const stringObj = { a: "Apple", b: "Ball" };
console.log(stringObj);
const strobj = getRandomKeyValue<string>(stringObj);
console.log(strobj);
