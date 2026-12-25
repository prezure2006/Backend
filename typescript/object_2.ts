// Object returning fucntion this is so cool
function getuserv(): { name?: string; readonly age: number } {
  return {
    age: 89,
  };
}
console.log(getuserv());
// {annotations lives here}
// question mark makes thigns optional
// read only properties make them just to ream cant editable and changle afetr declearig
