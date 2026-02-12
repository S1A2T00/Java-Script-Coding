let arr1=[1,2,3];
let arr2=[4,5,6];
let arr3=[...arr1,...arr2];
console.log(arr3);
let arr4=[0,...arr1,7,...arr2,8];
console.log(arr4);
let copy=[...arr1];
console.log(copy);



//With objects
let emp={id:1,name:"Satyam"};
let details={...emp,role:"Developer"};
console.log(details);
console.log(emp);

let copyEmp={...emp};
copyEmp.name="Rahul";

console.log(copyEmp);
console.log(emp);

let a1=[1,2,{name:"Satyam"}];
let a2=[...a1];
console.log(a2);
a2[2].name="Rahul";
console.log(a2);
console.log(a1);