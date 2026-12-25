interface Footballer {
  readonly name: string; // readonly means cant change
  ratings: number;
  strong?: string; // ? is optional
}
interface mathOps {
  (a: number, b: number): number;
}
const fb1: Footballer = {
  name: "Cristiano Ronaldo",
  ratings: 77,
  strong: "Yes",
};
interface Person {
  firstName: string;
  lastName: string;
  age: number;
  sayHello(): void;
}
function greet(person: Person) {
  console.log(`Hello ${person.firstName} ${person.lastName}`);
  person.sayHello();
}

const multiply: mathOps = (a, b) => {
  return a * b;
};

const jhon = {
  firstName: "Jhon",
  lastName: "Doe",
  age: 35,
  sayHello() {
    console.log("Hello");
  },
};
greet(jhon);
