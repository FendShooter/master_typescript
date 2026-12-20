const words = ['red', 'blue', 'green', 'yellow'];

let foundWord: boolean;

for (let i = 0; i < words.length; i++) {
  if (words.includes('green')) {
    foundWord = true;
  }
}

// COMMENT Variable whose type cannot be inferred correctly

let numbers = [-10, -1, 12];
let numberAboveZero: boolean | number = false;
// let numberAboveZero: boolean | number | undefined = false;

for (let i = 0; i < numbers.length; i++) {
  const current = numbers[i];
  if (current !== undefined && current > 0) {
    numberAboveZero = current;
  } else {
    numberAboveZero = true;
  }
}
