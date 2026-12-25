// Decleration merging
// Original Interface
interface Car {
  brand: string;
  start(): void;
}
//Continuing;
interface Car {
  model: string;
  stop(): void;
}

const myCar: Car = {
  brand: "Buggati",
  model: "Veryon",
  start(): void {
    console.log("Car is starting");
  },
  stop(): void {
    console.log("Car is Stopping");
  },
};
console.log(myCar.brand);

myCar.start();
console.log(myCar.model);
myCar.stop();
