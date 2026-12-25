type UserInfo = {
  first: string;
  last: string | number;
  age: number;
};
type accountInfo = {
  email: string;
  password: string;
};
type user = UserInfo & accountInfo;
const huxn: user = {
  password: "Kalia",
  email: "Konsvbios",
  age: 56,
  last: "Lu;u",
  first: "king",
};
console.log(huxn);
// | is used for union like 1 prop can have two or more types
