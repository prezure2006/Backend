function uniqueData<H>(item: H, valu: H): [H, H] {
  return [item, valu];
}
interface Dog {
  name: string;
  breed: string;
}
const dog1 = uniqueData<Dog>(
  { name: "Buddy", breed: "Unknown" },
  { name: "Diddy", breed: "Harraser" },
);
console.log(dog1);
