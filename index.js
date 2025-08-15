// Simple Hash Table example in JavaScript
// Collision handling: Separate Chaining (store multiple items in the same bucket)

class CustomHashTable {
  constructor(size = 50) {
    this.table = new Array(size); // create empty table
  }

  // Simple custom hash function
  // It takes each character code and adds them together
  hash(key) {
    let hashValue = 0;
    for (let i = 0; i < key.length; i++) {
      hashValue += key.charCodeAt(i) * (i + 1);
    }
    return hashValue % this.table.length; // keep index inside table size
  }

  // Add or update a key-value pair
  insert(key, value) {
    const index = this.hash(key);

    // if bucket is empty, make an array here
    if (!this.table[index]) {
      this.table[index] = [];
    }

    // check if key already exists and update
    for (let pair of this.table[index]) {
      if (pair[0] === key) {
        pair[1] = value;
        return;
      }
    }

    // otherwise add new key-value pair
    this.table[index].push([key, value]);
  }

  // Get value by key
  get(key) {
    const index = this.hash(key);
    const bucket = this.table[index];
    if (!bucket) return undefined;

    for (let pair of bucket) {
      if (pair[0] === key) {
        return pair[1];
      }
    }
    return undefined;
  }

  // Delete a key-value pair
  delete(key) {
    const index = this.hash(key);
    const bucket = this.table[index];
    if (!bucket) return false;

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        return true;
      }
    }
    return false;
  }
}

// ==== Example usage ====

// create a new table
const hashTable = new CustomHashTable(10);

// insert data
hashTable.insert("name", "Alice");
hashTable.insert("age", 25);
hashTable.insert("email", "alice@example.com");

// get data
console.log("name →", hashTable.get("name"));  // Alice
console.log("age →", hashTable.get("age"));    // 25
console.log("email →", hashTable.get("email"));// alice@example.com

// collision test
hashTable.insert("eman", "Collision Example");
console.log("eman →", hashTable.get("eman"));

// delete data
console.log("Deleting age:", hashTable.delete("age")); // true
console.log("age after deletion →", hashTable.get("age")); // undefined

// see internal table
console.log(hashTable.table);
