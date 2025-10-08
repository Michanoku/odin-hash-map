// Use everytime bucket is accessed through index 
//  if (index < 0 || index >= buckets.length) {
//    throw new Error("Trying to access index out of bounds");
//  }

class HashMap {
  constructor(loadFactor=0.75, capacity=16) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
  }
   
  hash(key) {
   let hashCode = 0;
      
   const primeNumber = 31;
   for (let i = 0; i < key.length; i++) {
     hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
   }
   return hashCode;
 } 
}
