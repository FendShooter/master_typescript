"use strict";
class ArrayNumbers {
    collection;
    constructor(collection) {
        this.collection = collection;
    }
    get(index) {
        if (this.collection !== undefined) {
            return this.collection[index];
        }
        return undefined;
    }
}
class ArrayString {
    collection;
    constructor(collection) {
        this.collection = collection;
    }
    get(index) {
        if (this.collection !== undefined) {
            return this.collection[index];
        }
        return undefined;
    }
}
class Generics {
    collection;
    constructor(collection) {
        this.collection = collection;
    }
    get(index) {
        if (this.collection !== undefined) {
            return this.collection[index];
        }
    }
}
// const value = new Generics(['hello world', 'hi', 'hola']);
const value = new Generics([200, -60, -25, 15]);
console.log(value.get(2));
