# Arrays

All the syntax and logic practice in the console/script.js file. Documenting the learning process.

---

## 🚀 Features
- `index.html` - skeleton
- `script.js` - functionality

---

## 🛠️ Tech Stack
- Language/Framework: `HTML` and `JavaScript`
- Tools: `VS Code` - wrote the code, `GitHub` - storing the code

---
## 📖 Notes

<aside>
📖

- strings are immutable. which means we can not change the indices inside a string directly. we have to make a new variable to make changes inside the string.
- arrays ,on the other hand, are mutable. you can change the index value directly by writing the “arrayName[0]=new value”. and it will change the value of the index without the need of making a new array.
</aside>

<aside>
💡

### looping over arrays:

### **for of loop:**

we can change the index value inside the array with this loop but that will be indirectly approaching the index value.

**how we do it:**

first we have our array variable. 

```jsx
let items = [250, 300, 900, 800, 50];
```

then for reaching out or targeting each index we are going to create another variable that is index.

```jsx
let i = 0;
```

now for applying the loop on this we will use the i++ inside and then make the changes we want to change by targeting them.

```jsx
for (let val of items) {
    console.log(`Value at index ${i} is ${val}`); 
    let offer = val / 10;
    items[i] = items[i] - offer;
    console.log(`Value after offer is ${items[i]}`);
    i++;
};
```

in this example we put the discount on each price, inside the for of loop.

### **For loop:**

meanwhile with for loop we can do it like this.

```jsx
let items = [250, 300, 900, 800, 50];

for (let i = 0; i < items.length; i++) {
let offer = items[i] / 10;
items[i] -= offer;
}

console.log(items);
```

Heres the console preview:

![Screenshot 2025-09-02 at 12.07.36 AM.png](attachment:5de49135-0e9a-4d6b-8511-e611cfb3fccc:Screenshot_2025-09-02_at_12.07.36_AM.png)

 

</aside>

<aside>
💡

**Changing the index directly from the array without making a new variable:**

This is how you can change the value inside the main array. Whether inside the loop or not.

```jsx
items[i] = items[i] - offer;
```

</aside>

<aside>
➡️

## Array methods:

- the name starts with the small letter. capital letter will not be accepted.

**push()** - will add an item at the end of the existing values

**pop()** - eliminates the last item.

**toString()** - prints the array as a string 

```jsx
let foodItem = ["potato", "banana", "cherry", "avocado"];

// foodItem.push("orange");

// foodItem.pop(foodItem);
foodItem.toString(foodItem);
// toString is not going to change the actual array. it just prints the array as a string inside the console.
console.log(foodItem);

```

![Screenshot 2025-09-03 at 3.24.36 PM.png](attachment:9f0d04d5-94b6-4b97-95d6-1bcbf07adff4:Screenshot_2025-09-03_at_3.24.36_PM.png)

![Screenshot 2025-09-03 at 3.25.36 PM.png](attachment:a4617ec5-139e-4bf9-a324-80524283646c:Screenshot_2025-09-03_at_3.25.36_PM.png)

![Screenshot 2025-09-03 at 3.26.54 PM.png](attachment:2ce50047-4b74-4ff3-9ed7-8853ebd3dc99:Screenshot_2025-09-03_at_3.26.54_PM.png)

### concat() - adds two or more arrays.

adds the arrays in a new array. does not change the original arrays. as in if you print the original array after concatinating it woth others it still holds its own separate array.

```jsx
let marvelHeroes = ["ironman", "blackpanther", "blackwidow", "hawkeye", "loki"];
let dcHeroes = ["superman", "batman", "shazam"];

let heroes = marvelHeroes.concat(dcHeroes);

console.log (heroes);
```

![Screenshot 2025-09-03 at 3.22.39 PM.png](attachment:e348dad4-b63e-4932-ae2b-30b5a7b964df:Screenshot_2025-09-03_at_3.22.39_PM.png)

### unShift() - adds value from the start of the array — acts as push() but for the start of the array

```jsx
let stationary = ["pencilCase", "sketchBook", "crayons", "journal"];
console.log(stationary);
// adding "stickyNotepad" at the start of the stationary array by using .unshift() method.
stationary.unshift("stickyNotepad");
console.log(stationary);
```

![Screenshot 2025-09-03 at 4.01.27 PM.png](attachment:f289d288-b0da-44d0-b567-a3ec0e55d3a5:Screenshot_2025-09-03_at_4.01.27_PM.png)

### shift() - removes value on the start — acts as a pop() but for the start as well

```jsx
let stationary = ["pencilCase", "sketchBook", "crayons", "journal"];
console.log(stationary);

let order = stationary.shift();
console.log("deleted", order);
console.log(stationary);
```

![Screenshot 2025-09-03 at 3.54.37 PM.png](attachment:a4408bda-3982-4403-9a1f-e66b86b2c83c:Screenshot_2025-09-03_at_3.54.37_PM.png)

### slice()

to take out a slice from the array by giving starting and ending value.

that will be an index number 0-9 or so. 

```jsx
let arr = [1, 2, 3, 4, 5, 6, 7, 8];

console.log(arr.slice(4, 6));
```

![Screenshot 2025-09-03 at 5.09.49 PM.png](attachment:a4427695-8f2a-4cff-b9fa-52dd21560d0a:Screenshot_2025-09-03_at_5.09.49_PM.png)

### splice()

we can do three things with this method:

- add,
- delete and
- replace an element

from the array by applying this method.

```jsx

let arr = [1, 2, 3, 4, 5, 6, 7, 8];

// Replace Element first is index number, second is how many we want to delete and third value inside the splice() is the element we want to replace the said index with
arr.splice(2, 1, 101);

// add element -- it will not delete any index because we said 0. thenit will put the addElement after the said index.
arr.splice(2, 0, 101);

// delete element -- you dont need to always add new elements you can close the parentheses after the second value. first is where we want to start the cut from and second value is the end of the cut. the values after the end and before the start number will not be deleted and will be printed as is.
arr.splice(2, 3);
```

![Screenshot 2025-09-03 at 5.23.30 PM.png](attachment:95d4c77d-5517-42aa-8fe8-b6310ef26fc1:Screenshot_2025-09-03_at_5.23.30_PM.png)

</aside>
---

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/mrymzm/Arrays.git

