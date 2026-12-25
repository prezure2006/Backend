interface Vehicle {
  start(): void;
  stop(): void;
}
class Car implements Vehicle {
  start(): void {
    console.log("Car is starting");
  }
  stop(): void {
    console.log("Car is stopping");
  }
}
const buggati = new Car();
buggati.start();
buggati.stop();
