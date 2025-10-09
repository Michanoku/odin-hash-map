import { LinkedList } from './list.js';

// The class for the hash map, uses a linkedlist class for bucket contents
class HashMap {
  constructor(loadFactor=0.75, capacity=16) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
    this.buckets = new Array(this.capacity);
  }
   
  // Hash the keys
  hash(key) {
   let hashCode = 0;
      
   const primeNumber = 31;
   for (let i = 0; i < key.length; i++) {
     hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
   }
   return hashCode;
  } 

  // Returns current loadlevel for expanding buckets
  loadLevel() {
    return this.capacity * this.loadFactor;
  }

  set(key, value) {
    // Check if we need to expand the bucket before adding
    if (this.length() > this.loadLevel()) {
      this.expand();
    }
    // Find the correct bucket using hash
    const bucket = (this.hash(key) % this.capacity);
    // If the bucket exceeds the valid bucket range, throw error
    if (bucket < 0 || bucket >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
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
    return this.buckets[bucket].remove(key);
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
    this.buckets = new Array(this.capacity);
  }

  // Return an array of all keys
  keys() {
    return this.#getDataRec('key');
  }

  // Return an array of all values
  values() {
    return this.#getDataRec('value');
  }

  // Return an array of all entries
  entries() {
    return this.#getDataRec('entries');
  }

  // Recursively goes through all buckets and gets data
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

  // Double the buckets
  expand() {
    // Save all current entries to an array of arrays
    const entries = this.entries();
    // Double the capacity
    this.capacity = this.capacity * 2;
    // Clear the buckets and get new ones
    this.clear();
    // Repopulate the map with the previously saved entries
    entries.forEach(entry => {
      this.set(entry[0], entry[1]);
    });
  }
}

export { HashMap }