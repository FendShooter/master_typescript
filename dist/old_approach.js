class OldSorter {
    collection;
    constructor(collection) {
        this.collection = collection;
    }
    sort() {
        const { length } = this.collection;
        for (let i = 0; i < length; i++) {
            console.log('i ===>', i);
            for (let j = 0; j < length - i - 1; j++) {
                const current = this.collection[j];
                const next = this.collection[j + 1];
                if (current !== undefined && next !== undefined && current > next) {
                    console.log('j ===>', j);
                    this.collection[j] = next;
                    this.collection[j + 1] = current;
                }
            }
        }
        console.log(this.collection);
    }
}
export { OldSorter };
