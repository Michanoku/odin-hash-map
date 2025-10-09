import { HashMap } from './hash-map.js';

const test = new HashMap();

// Add a bunch of items to the map
test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

// Do a bunch of tests
console.log(test.length()); // 12
console.log(test.get('grape')); // purple
console.log(test.get('papico')); // null
console.log(test.has('grape')); // true
console.log(test.has('papico')); // false
console.log(test.remove('grape')); // true
console.log(test.remove('papico')); // false
console.log(test.has('grape')); // false
console.log(test.keys()); // apple, banana, carrot, ....
console.log(test.values()); // red, yellow, orange
console.log(test.entries()); 

// Change some existing keys values
test.set('apple', 'green');
test.set('banana', 'brown');

// Add the grape previously erased
test.set('grape', 'purple');

// Do more tests
console.log(test.length()); // 12
console.log(test.get('apple')); // green
console.log(test.get('banana')); // brown
console.log(test.loadLevel());

// Add a new item, prompting an expansion in the map
test.set('moon', 'silver');

// Change some existing keys values
test.set('hat', 'white');
test.set('ice cream', 'black');

// Do a bunch of tests on the expanded map
console.log(test.length()); // 13
console.log(test.get('hat')); // white
console.log(test.get('ice cream')); // black
console.log(test.has('grape')); // true
console.log(test.has('papico')); // false
console.log(test.remove('grape')); // true
console.log(test.remove('papico')); // false
console.log(test.has('grape')); // false
console.log(test.keys()); // apple, banana, carrot, ....
console.log(test.values()); // red, yellow, orange
console.log(test.entries()); 
console.log(test.loadLevel()); // 24