import { LinkedList } from './list.js';

// Use everytime bucket is accessed through index 
//  if (index < 0 || index >= buckets.length) {
//    throw new Error("Trying to access index out of bounds");
//  }

class HashMap {
  constructor(loadFactor=0.75, capacity=16) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
    this.buckets = new Array(this.capacity);
  }
   
  hash(key) {
   let hashCode = 0;
      
   const primeNumber = 31;
   for (let i = 0; i < key.length; i++) {
     hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
   }
   return hashCode;
  } 

  set(key, value) {
    // Find the correct bucket using hash
    const bucket = (this.hash(key) % this.capacity);
    // If the bucket exceeds the valid bucket range, throw error
    if (bucket < 0 || bucket >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }
    if (this.length() === (this.capacity * this.loadFactor)) {
      // Double the buckets
    }
    // If the bucket is completely empty, create the list for it
    if (!(bucket in this.buckets)) {
      this.buckets[bucket] = new LinkedList();
    }
    this.buckets[bucket].append({ key, value });
  }

  get(key) {
    // Find the correct bucket using hash
    const bucket = (this.hash(key) % this.capacity);
    // If the bucket doesn't exist in the first place
    if (!(bucket in this.buckets)) {
      return null;
    }
    // Lists have a find function, which already returns null if not found
    return this.buckets[bucket].get(key);
  }

  has(key) {
    // Find the correct bucket using hash
    const bucket = (this.hash(key) % this.capacity);
    // If the bucket doesn't exist in the first place
    if (!(bucket in this.buckets)) {
      return false
    }
    // Lists have a contains function, which already returns false if not found
    return this.buckets[bucket].contains(key);
  }

  remove(key) {
    // Find the correct bucket using hash
    const bucket = (this.hash(key) % this.capacity);
    // If the bucket doesn't exist in the first place
    if (!(bucket in this.buckets)) {
      return false
    }
    // Lists have a removeAt function, which already returns false if not found
    return this.buckets[bucket].contains(key);
  }

  length() {
    // Use reduce to get a count of all keys in all lists
    const keyCount = this.buckets.reduce((count, list) => {
      if (list) {
        // Lists have a size method, so use that
        return count + list.size();
      }
      // If there is no list, return the count
      return count;
    }, 0);
    return keyCount;
  }

  clear() {
    // Clearing all entries should be as easy as to reset the array
    this.capacity = 16;
    this.buckets = new Array(this.capacity);
  }

  keys() {
    return this.#getDataRec('key');
  }

  values() {
    return this.#getDataRec('value');
  }

  // Recursively goes through all buckets and gets keys
  #getDataRec(data) {
    const dataArray = this.buckets.reduce((array, list) => {
      if (list) {
        // Lists have a toArray function to get each array. Concat them together
        return array.concat(list.toArray(data));
      }
      return array;
    }, []);
    return dataArray;
  }
}

export { HashMap }
