export class CharactersCollection {
  constructor(public characters: string) {}
  get length(): number {
    return this.characters.length;
  }
  swap(leftIndex: number, rightIndex: number): void {
    const character = this.characters.split('');
    if (
      character[leftIndex] !== undefined &&
      character[rightIndex] !== undefined
    ) {
      const leftHand = character[leftIndex];
      character[leftIndex] = character[rightIndex];
      character[rightIndex] = leftHand;
      this.characters = character.join('');
    }
  }
  compare(leftIndex: number, rightIndex: number): boolean {
    if (
      this.characters[leftIndex] !== undefined &&
      this.characters[rightIndex] !== undefined
    ) {
      return (
        this.characters[leftIndex].toLowerCase() >
        this.characters[rightIndex].toLowerCase()
      );
    }
    return false;
  }
}
