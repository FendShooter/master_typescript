export abstract class Sorter {
  abstract length: number;
  abstract swap(leftIndex: number, rightIndex: number): void;
  abstract compare(leftIndex: number, rightIndex: number): boolean;
  sort(): void {
    const {length} = this;
    for (let i = 0; i < length; i++) {
      for (let j = 0; j < length - i - 1; j++) {
        if (this.compare(j, j + 1)) {
          this.swap(j, j + 1);
        }
      }
    }
    console.log(this);
  }
  // sort(): void {
  //   const {length} = this.collection;
  //   console.log('length', length);
  //   for (let i = 0; i < length; i++) {
  //     console.log('i ===>', i);
  //     for (let j = 0; j < length - i - 1; j++) {
  //       if (this.collection.compare(j, j + 1)) {
  //         this.collection.swap(j, j + 1);
  //       }
  //     }
  //   }
  //   console.log(this.collection);
  // }
}
