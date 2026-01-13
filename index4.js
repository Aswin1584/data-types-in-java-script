//non primitive datatype
//object
let person={
    firstName:"siva",
    lastName:"kumar",
    age:23,
    adress:{
        city:"chennai",
        state:"tamilnadu"
    },
    course:"javascript"
}    
console.log(person);

//how to get the values
//dot notation
console.log(person.firstName);
console.log(person.adress);
console.log(person.adress.city);

//bracket notation
console.log(person['age']);
console.log(person['adress']['state']);


//print only keys

console.log(Object.keys(person));

//print only values
console.log(Object.values(person));

//print only entries
console.log(Object.entries(person));

//how to get the values
//dot notation

console.log(person.firstName);
console.log(person.adress);
console.log(person.adress.city);