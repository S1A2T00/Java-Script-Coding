const Person = {
  name: "Satyam",
  age: 20,
  phone: 1234
};

const { a,b,c,d, name } = Person;
console.log(a,b,c,d,name);
let {name:personName, age:personAge} = Person;
console.log(personName, personAge);

