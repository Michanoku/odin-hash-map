// The class for the linked list, that uses node class objects to make the list
class LinkedList {
  constructor(head=null) {
    // Set the head to null at first
    this._head = head;
  }

  append(value) {
    // Create the new node with the value
    const newNode = new Node(value, null);
    // Check if the head exists
    if (this._head) {
      // Use the tail function to find the tail of the list
      const tail = this.tail();
      // Point the tail of the list at the new node, making it the new tail
      tail.nextNode = newNode;
    } else {
      // The new node will be the head
      this._head = newNode;
    }
  }

  prepend(value) {
    // Create the new node
    const newNode = new Node(value, null);
    // If a head exists, point the new node at the current head
    if (this._head) {
      newNode.nextNode = this._head;
    } 
    // Set the node as the head
    this._head = newNode;
  }

  head() {
    return this._head;
  }

  tail() {
    return this.#tailRec(this._head);
  }

  #tailRec(node) {
    // If the head is null, return error.
    if (!node) {
      return "Error. List has no nodes.";
    }
    // If the current node does not point at anything, return it
    if (node.nextNode === null) {
      return node;
    }
    // Otherwise check the next node
    return this.#tailRec(node.nextNode);
  }

  toArray(data) {
    return this.#toArrayRec(this._head, new Array(), data);
  }

  #toArrayRec(node, array, data) {
    // If the head is null, return error.
    if (!node) {
      return "Error. List has no nodes.";
    }
    // If the next node does not exist, push the final key or value and return
    if (node.nextNode === null) {
      array.push(node.value[data]);
      return array;
    }
    // Push the key or value and call the function again
    array.push(node.value[data]);
    return this.#toArrayRec(node.nextNode, array, data);
  }

  toString() {
    return this.#toStringRec(this._head, '');
  }

  #toStringRec(node, listString) {
    // If the head is null, return error.
    if (!node) {
      return "Error. List has no nodes.";
    }
    // If the next node does not exist, concat the final string, and return it
    if (node.nextNode === null) {
      listString = listString.concat(`( ${node.value} ) -> null`);
      return listString;
    }
    // Concat the string and call the function again
    listString = listString.concat(`( ${node.value} ) -> `);
    return this.#toStringRec(node.nextNode, listString);
  }

  size() {
    return this.#sizeRec(this._head, 0);
  }

  #sizeRec(node, counter) {
    // If the head is null, return error.
    if (!node) {
      return "Error. List has no nodes.";
    }
    // If there is no next node, return the counter (but count the node first)
    if (node.nextNode === null) {
      return counter + 1;
    }
    // Otherwise call the function with the counter updated to 1
    return this.#sizeRec(node.nextNode, counter + 1);
  }

  at(index) {
    // Check for a valid index integer
    if (!Number.isInteger(index) || index < 0) {
      return "Error. Not a valid index. Please provide a positive integer."
    }
    return this.#atRec(index, this._head);
  }

  #atRec(index, node) {
    // If the head is null, return error.
    if (!node) {
      return "Error. List has no nodes.";
    }
    // If the index is not 0 yet but there is no next node, show error
    if (index > 0 && node.nextNode === null) {
      return "Error. No node found. Index higher than list length.";
    };
    // If the index is at 0, return the node
    if (index === 0) {
      return node;
    }
    return this.#atRec(index - 1, node.nextNode);
  }

  pop() {
    return this.#popRec(this._head, null)
  }

  #popRec(node, previous) {
    // If the head is null, return error.
    if (!node) {
      return "Error. List has no nodes.";
    }
    // If the current node does not point at anything
    if (node.nextNode === null) {
      // Set the previous node nextNode to null
      previous.nextNode = null;
      return;
    }
    // Otherwise check the next node
    return this.#popRec(node.nextNode, node);
  }

  contains(key) {
    return this.#containsRec(key, this._head);
  }

  #containsRec(key, node) {
    // If the head is null, return error.
    if (!node) {
      return "Error. List has no nodes.";
    }
    // If the value was found, return true
    if (node.value.key === key) {
      return true;
    }
    // If the end of the list was reached, return false
    if (node.nextNode === null) {
      return false;
    }
    return this.#containsRec(key, node.nextNode);
  }

  find(key) {
    return this.#findRec(key, this._head, 0, 'index');
  }

  get(key) {
    return this.#findRec(key, this._head, 0, 'value');
  }

  #findRec(key, node, index, returnValue) {
    // If the head is null, return error.
    if (!node) {
      return "Error. List has no nodes.";
    }
    // If the value was found, return index
    if (node.value.key === key) {
      return returnValue === 'index' ? index : node.value.value;
    }
    // If the end of the list was reached, return null
    if (node.nextNode === null) {
      return null;
    }
    return this.#findRec(key, node.nextNode, index + 1, returnValue);
  }

  insertAt(value, index) {
    return this.#insertAtRec(value, index, this._head, null);
  }

  #insertAtRec(value, index, node, previous) {
    // If the head is null, return error.
    if (!node) {
      return "Error. List has no nodes.";
    }
    // If the index is not 0 yet but there is no next node, show error
    if (index > 0 && node.nextNode === null) {
      return "Error. Index higher than list length.";
    };
    // If the index is at 0, add new node, and adjust all pointers
    if (index === 0) {
      const newNode = new Node(value, node);
      previous.nextNode = newNode;
      return;
    }
    return this.#insertAtRec(value, index - 1, node.nextNode, node);
  }

  remove(key) {
    // Find the index of the key
    const index = this.find(key);
    // If not found, return false
    if (!index) {
      return false;
    } 
    // Remove the item and return true
    this.removeAt(index);
    return true;
  }

  removeAt(index) {
    return this.#removeAtRec(index, this._head, null);
  }

  #removeAtRec(index, node, previous) {
    // If the head is null, return error.
    if (!node) {
      return "Error. List has no nodes.";
    }
    // If the index is not 0 yet but there is no next node, show error
    if (index > 0 && node.nextNode === null) {
      return "Error. Index higher than list length.";
    };
    // If the index is at 0, add new node, and adjust all pointers
    if (index === 0) {
      previous.nextNode = node.nextNode;
      node.nextNode = null;
      return;
    }
    return this.#removeAtRec(index - 1, node.nextNode, node);
  }
}

// A node in the list
class Node {
  // A simple class, only needs its value and a pointer to the next node
  constructor(value=null, nextNode=null) {
    this.value = value;
    this.nextNode = nextNode;
  };
}

export { LinkedList }