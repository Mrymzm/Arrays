// let marks = [93,45,28,23,100];
// console.log(marks);
// console.log(marks.length);

// let heroes = ["ironman","spiderman","hulk","antman","harold","thor","captainAmerica","blackWidow"];
//for loop
// for (let i=0 ; i < heros.length ; i++ ) {
//     console.log(i);
// };
//for-of loop -- changes by adding string method
// for (let hero of heroes){
//     console.log(hero.toUpperCase())
// };

//practice question -- measure average class numbers.

// let marks = [93,45,28,23,100,66,88,36];
// let sum= 0;
// for (let mark of marks){
//     sum += mark
// };

// let avg = sum / marks.length
// console.log(`Average marks of class are ${avg}.`);

// let marks = [100,88,89,77,66,34,99,22];
// let sum = 0;
// for (let mark of marks){
//     sum += mark
// }
// let avg = sum / marks.length
// console.log(`Average marks of this class = ${avg}`);

//pq#2 -- change the price value by adding 10% discount offer.

let items = [250, 300, 900, 800, 50];
// changing index's value from inside the array using for of loop

// let i = 0;

// for (let val of items) {
//     console.log(`Value at index ${i} is ${val}`);
//     let offer = val / 10;
//     items[i] = items[i] - offer;
//     console.log(`Value after offer is ${items[i]}`);
//     i++;
// };

// changing index's value from inside the array using for loop

// for (let i = 0; i < items.length; i++) {
//     let offer = items[i] / 10;
//     items[i] -= offer;
// }
// console.log(items);

// Array Methods:

// push(), pop(), toString() methods

// let foodItem = ["potato", "banana", "cherry", "avocado"];

// // foodItem.push("orange");

// // foodItem.pop(foodItem);
// // foodItem.toString(foodItem);
// // toString is not going to change the actual array. it just prints the array as a string inside the console.
// console.log(foodItem);

//concat method
// let marvelHeroes = ["ironman", "blackpanther", "blackwidow", "hawkeye", "loki"];
// let dcHeroes = ["superman", "batman", "shazam"];
// let heroes = marvelHeroes.concat(dcHeroes);
// console.log (heroes);

// shift(), unShift() methods -- deletes and adds value at the start of the array respectively

// let stationary = ["pencilCase", "sketchBook", "crayons", "journal"];
// console.log(stationary);
// // adding "stickyNotepad" at the start of the stationary array by using .unshift() method.
// stationary.unshift("stickyNotepad");
// console.log(stationary);

// slice(), splice() methods

// let arr = [1, 2, 3, 4, 5, 6, 7, 8];

// console.log(arr.slice(4, 6));

// // Replace Element first is index number, second is how many we want to delete and third value inside the splice() is the element we want to replace the said index with
// arr.splice(2, 1, 101);

// // add element -- it will not delete any index because we said 0. thenit will put the addElement after the said index.
// arr.splice(2, 0, 101);

// // delete element -- you dont need to always add new elements you can close the parentheses after the second value. first is where we want to start the cut from and second value is the end of the cut. the values after the end and before the start number will not be deleted and will be printed as is.
// arr.splice(2, 3); 

//practice question:

//make a comapnies' array
// let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

// // a. remove the first company from the array

// // let deleted = companies.shift();
// // console.log(`Deleted ${deleted}`)

// // b. remove uber and add ola in its place

// // let replace = companies.splice(2, 1, "Ola");
// // console.log(companies);

// //c. Add Amazon at the end

// let add = companies.push("Amazon");
// console.log(companies);