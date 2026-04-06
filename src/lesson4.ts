// try {
//   console.log('Hello World');
//   someFunction();
// } catch {
//   console.log('oops, error');
// } finally {
//   console.log('the end of program');
// }

// let stars = '';

// for (let i = 0; i < 5; i++) {
//   for (let j = 0; j < i + 1; j++) {
//     stars += '* ';
//   }
//   if (i == 3) {
//     continue;
//   }
//   stars = stars.trim();
//   stars += '\n';
// }
// console.log(stars);

// let arrA = [1, 2, 3];
// let arrB = arrA;
// console.log(arrA === arrB);

// let someStr = 'hello';
// let someStr2 = someStr;

// console.log(someStr);
// console.log(someStr2);

// someStr = 'hu';

// console.log(someStr);
// console.log(someStr2);

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];

// let arr3 = [...arr1, ...arr2];
// console.log(arr3);
//
//
//
//
// const allAroundFruits = ['banana', 'apple'];
// const summerFruits = ['watermelon'];
// const isSummer = true;

// const fruits = [...allAroundFruits, ...(isSummer ? summerFruits : [])];
// console.log(fruits);
// -----------------------------------------
// let str = 'hello';
// console.log(str.split(''));
// console.log([...str]);
//
// -----------------------------------------
// let arr1 = [1, 2, 3];
// let arr2 = [...arr1];

// console.log(arr1 === arr2);
// -----------------------------------------
// let i = 0;
// for (; i < 3; i++) {
//   setTimeout(() => {
//     console.log(i);
//   }, 1000);
// }

// let i = 3;

// for (let i = 0; i < 3; i++) {
//   setTimeout(() => {
//     console.log(i);
//   }, 1000);
// }

// let classpoints = [2, 3];
// let yourpoints = 5;
// let allPoints = [...classpoints, yourpoints];
// console.log(allPoints);
// let res = allPoints.reduce((accumulator, element) => accumulator + element) / allPoints.length;
// console.log(res);

//
// let busStops = [
//   [10, 0],
//   [3, 5],
//   [5, 8],
// ];
// let arr = busStops.flat(Infinity);
// console.log(arr);
// let res = 0;
// for (let i = 0; i < busStops.length; i++) {
//   if (i % 2 == 0) {
//     res = res + arr[i];
//   } else {
//     res = res - arr[i];
//   }
//   console.log(res);
// }
// console.log(res);

const numbers = [-1, 4]
let startNum = numbers[0]
const maxNum: number = numbers.at(-1)!

let index = 0

while (startNum < maxNum) {
  const absDiff = Math.abs(numbers[index + 1] - numbers[index])
  startNum++

  if (absDiff !== 1) {
    numbers.splice(index + 1, 0, startNum)
  }
  console.log(startNum)
  console.log(index)
  console.log()
  index++
}

// while (numbers[index] != maxNum) {
//   console.log(numbers[index]);
//   console.log();
//   let absDiff = Math.abs(numbers[index + 1] - numbers[index]);
//   console.log('diff: ' + absDiff);
//   if (absDiff == 1) {
//     index++;
//     continue;
//   }
//   console.log('num + 1: ' + numbers[index + 1]);
//   numbers.splice(numbers[index + 1], 0, numbers[index] + 1);
//   console.log(numbers);
//   index++;
// }
console.log(numbers)
