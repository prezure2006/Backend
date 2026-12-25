class Dog {
  bark(): void {
    console.log("Woof?");
  }
}
class Cat {
  meow(): void {
    console.log("Meow");
  }
}
function animalsCok(animal: Dog | Cat): void {
  if (animal instanceof Dog) {
    animal.bark();
  } else {
    animal.meow();
  }
}
const diddy = new Dog();

animalsCok(diddy);
