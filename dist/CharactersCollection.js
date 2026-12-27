export class CharactersCollection {
    characters;
    constructor(characters) {
        this.characters = characters;
    }
    get length() {
        return this.characters.length;
    }
    swap(leftIndex, rightIndex) {
        const character = this.characters.split('');
        if (character[leftIndex] !== undefined &&
            character[rightIndex] !== undefined) {
            const leftHand = character[leftIndex];
            character[leftIndex] = character[rightIndex];
            character[rightIndex] = leftHand;
            this.characters = character.join('');
        }
    }
    compare(leftIndex, rightIndex) {
        if (this.characters[leftIndex] !== undefined &&
            this.characters[rightIndex] !== undefined) {
            return (this.characters[leftIndex].toLowerCase() >
                this.characters[rightIndex].toLowerCase());
        }
        return false;
    }
}
