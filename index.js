/*var x=5;
let y=10;
const z=15
x=10;
y=100;
z=150; 
on peut pas redefinir un variable constant

console.log(x,y,z);*/

/*function testScope(){
    if(true)
    {
        var a ="visible partout";
        let b ="seulement dans le bloc";

    }
    console.log(a);
    console.log(b);
}
testScope();*/
//il maffiche (visble partout ) et erreur puis let et local 
/*function sayHello(name){
    retuen `Bonjour ${name}`;
}
const sayHelloArrow = (name)=>`Bonjour ${name}`;
console.log(sayHello("zaineb"));
console.log(sayHelloArrow("zanouba"));*/
// on a pas this et on ades argument 
/*const person ={
    name:"zaineb",
    sayHello: function(){
        console.log("hello"+this.name);
    },
    sayHelloArrow:()=>{
                console.log("hello"+this.name);

    },
};
person.sayHello();
person.sayHelloArrow();*/
/*hellozaineb
helloundefined 
puisqu il est global il affiche pas , doit etre local*/
/*import message, { PI, carre } from "./mathUtils.js";

message();
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));
//jai  pas derreur*/
/*const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
fruits.pop();
console.log(fruits);*/
// il maffiche (3) ['pomme', 'banane', 'orange']
/*const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
console.log(nums.map(n => n * 2));

// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0));

// Calcule la somme totale
console.log(nums.reduce((sum, n) => sum + n, 0));
/*     il maffiche (5) [2, 4, 6, 8, 10]
(2) [2, 4]
15*/
/*console.log(nums.find(n => n > 3));
console.log(nums.some(n => n < 0));
console.log(nums.every(n => n > 0));
/*4
false
true*/
//const user = { id: 1, name: "Ali", city: "Rabat" };//

// Déstructuration
/*const { name, city } = user;
console.log(`${name} habite à ${city}`);

// Renommage
const { name: fullName, ...rest } = user;
console.log(fullName);
console.log(rest);
/*Ali habite à Rabat
Ali
{id: 1, city: 'Rabat'}*/
/*const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});

p.then(result => console.log(result));*/
//Opération terminée !
/*async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}

getUsers();*/
//Erreur : fetch failed      il maffiche quefetch failed car je doit installe node-fetch
const name = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${name}, il est ${hour}h`);
//Bonjour Nadia, il est 20h
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2);

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4));
/*(4) [1, 2, 3, 4]
index.js:112
10*/

const settings = { theme: null };
console.log(settings.theme ?? "light"); 

const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email); // x@y.com
console.log(user2.address?.city);  // undefined
//parcque ladresse n'exsite pas et aussi le profile  nexsite pas 




