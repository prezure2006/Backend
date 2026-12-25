function uniqueDataType<Type>(item: Type, defaultValue: Type): [Type, Type] {
  // this fucntion understands its type from the first fucntion
  return [item, defaultValue];
}
const res = uniqueDataType("I am good", "I am nice");

console.log(res);
