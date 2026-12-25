function uniqueDataType1<Type>(item: Type, defaultValue: Type): [Type, Type] {
  // this fucntion understands its type from the first fucntion
  return [item, defaultValue];
}

const uniq = uniqueDataType1<boolean>(false, false);
console.log(uniq);
