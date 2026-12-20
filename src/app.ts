const add = (a: number, b: number): number => {
  return a + b;
};
console.log(add);

function divide(x: number, y: number): number {
  return x / y;
}

// COMMENT  VOID type

const voidFunction = (a: string, d: number): void => {
  console.log(a, d);
};

// COMMENT  never Type

const throwError = (message: string): never => {
  throw new Error(message);
};

const weatherData = {
  date: Date.now(),
  zone: 'Afr',
};

// const getWeather = (data: {date: number; zone: string}):void => {
//   console.log(data);
//   console.log(data);
// };
const getWeather = ({date, zone}: {date: number; zone: string}): void => {
  console.log(date);
  console.log(zone);
};
getWeather(weatherData);

const profile = {
  name: 'Alex',
  age: 32,
  coords: {
    lat: 11,
    long: 250,
  },
};

const {
  age: ages,
  coords: {lat},
} = profile;
console.log(ages, lat);
