type Manager = {
  id: number;
  name: string;
};
type Employee = {
  department: string;
  roll: number;
};
type manaWithEmpl = Manager & Employee;

const man: manaWithEmpl = {
  id: 34,
  name: "King",
  department: "Palace",
  roll: 66,
};
console.log(man.department);
