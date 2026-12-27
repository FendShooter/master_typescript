class ArrayNumbers {
  constructor(public collection: number[]) {}

  get(index: number): number | undefined {
    if (this.collection !== undefined) {
      return this.collection[index];
    }
    return undefined;
  }
}
class ArrayString {
  constructor(public collection: string[]) {}

  get(index: number): string | undefined {
    if (this.collection !== undefined) {
      return this.collection[index];
    }
    return undefined;
  }
}

class Generics<T> {
  constructor(public collection: T[]) {}

  get(index: number): T | undefined {
    if (this.collection !== undefined) {
      return this.collection[index];
    }
  }
}

// const value = new Generics(['hello world', 'hi', 'hola']);
const value = new Generics([200, -60, -25, 15]);
console.log(value.get(2));
