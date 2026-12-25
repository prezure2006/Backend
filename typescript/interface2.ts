interface PrimeMinister {
  name: string;
  age: number;
  qualification: boolean;
  printInfo(a: string, b: number, c: boolean): void;
}
const pm1: PrimeMinister = {
  name: "Narendra Modi",
  age: 80,
  qualification: false,
  printInfo(ap, bp, cp): void {
    console.log(`${ap} ${bp} ${cp}`);
  },
};
pm1.printInfo("Narendra Modi", 46, false);
