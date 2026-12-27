import {Sorter} from './sorter.js';

export class NumberCollection extends Sorter {
  constructor(public data: number[]) {
    super();
  }
  get length(): number {
    return this.data.length;
  }
  compare(leftIndex: number, rightIndex: number): boolean {
    if (
      this.data[leftIndex] !== undefined &&
      this.data[rightIndex] !== undefined
    ) {
      return this.data[leftIndex] > this.data[rightIndex];
    }
    return false;
  }

  swap(leftIndex: number, rightIndex: number): void {
    if (
      this.data[leftIndex] !== undefined &&
      this.data[rightIndex] !== undefined
    ) {
      let leftHand = this.data[leftIndex];
      this.data[leftIndex] = this.data[rightIndex];
      this.data[rightIndex] = leftHand;
    }
  }
}
