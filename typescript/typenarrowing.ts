type myType = string | number;
const king: myType = "King";
function examp(val: myType): void {
  if (typeof val === "string") {
    console.log(val.toUpperCase());
  } else {
    console.log(val.toFixed(2));
  }
}
examp("Fillers");
