import { Sorter } from './sorter.js';
export class NumberCollection extends Sorter {
    data;
    constructor(data) {
        super();
        this.data = data;
    }
    get length() {
        return this.data.length;
    }
    compare(leftIndex, rightIndex) {
        if (this.data[leftIndex] !== undefined &&
            this.data[rightIndex] !== undefined) {
            return this.data[leftIndex] > this.data[rightIndex];
        }
        return false;
    }
    swap(leftIndex, rightIndex) {
        if (this.data[leftIndex] !== undefined &&
            this.data[rightIndex] !== undefined) {
            let leftHand = this.data[leftIndex];
            this.data[leftIndex] = this.data[rightIndex];
            this.data[rightIndex] = leftHand;
        }
    }
}
