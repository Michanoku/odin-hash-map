# odin-hash-map
The Odin Project Hash Map Project

Hash map implementation using linked lists for bucket storage.

## Import

```js
import { HashMap } from './hash-map.js';
```

## Overview

- Uses a `LinkedList` class to handle hash collisions. The list is a version of the last project.
- Expands when the load factor threshold is reached.
- Supports key–value operations similar to the native `Map` object.

## Constructor

```js
new HashMap(loadFactor = 0.75, capacity = 16)
```

### Parameters
- **`loadFactor`** Maximum ratio of entries before resizing.
- **`capacity`** Initial number of buckets.

## Methods

### 1. `hash(key)`
Generates a hash code for a given key string.

### 2. `loadLevel()`
Returns the threshold at which the map expands (`capacity * loadFactor`).

### 3. `set(key, value)`
Adds or updates a key–value pair in the hash map.

### 4. `get(key)`
Retrieves the value associated with a key.

### 5. `has(key)`
Checks whether a key exists in the map.

### 6. `remove(key)`
Removes a key–value pair.  
Returns `true` if removed successfully, `false` otherwise.

### 7. `length()`
Returns the total number of stored keys across all buckets.

### 8. `clear()`
Resets the hash map to an empty state with the current capacity.

### 9. `keys()`
Returns an array of all keys.

### 10. `values()`
Returns an array of all values.

### 11. `entries()`
Returns an array of `[key, value]` pairs.

### 13. `#getDataRec(data)`
Internal helper method used by `keys()`, `values()`, and `entries()`  
to traverse all buckets and collect data.

### 13. `expand()`
Doubles the capacity and rehashes all existing entries.

## Dependencies

- Requires a `LinkedList` class with the following methods:
  - `append({ key, value })`
  - `get(key)`
  - `contains(key)`
  - `remove(key)`
  - `size()`
  - `toArray(dataType)`

  ## Final Thoughts

  This was a fun project to build. Considering the buckets were encouraged to be linked lists
  due to collision handling, I decided to reuse the linked list written in the last project and
  alter it to fit this projects needs, saving time. I stumbled upon some issues that helped
  me understand the relationships of these data models and how to use them. 