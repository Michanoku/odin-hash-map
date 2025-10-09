import { HashMap } from './hash-map.js';

const test = new HashMap() // or HashMap() if using a factory

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')

console.log(test.length()); // 12
console.log(test.get('grape')); // purple
console.log(test.get('papico')); // null
console.log(test.has('grape')); // true
console.log(test.has('papico')); // false
console.log(test.remove('grape')); // true
console.log(test.remove('papico')); // false
console.log(test.keys()); // apple, banana, carrot, ....
console.log(test.values()); // red, yellow, orange