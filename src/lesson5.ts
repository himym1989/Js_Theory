// function sum(a = 3, b) {
//   return a + b;
// }

// console.log(sum(11));

// INNER FUNCTION
// function Outer() {
//   let b = 5;
//   function Inner() {
//     let c = 5;
//     return b + 1;
//   }
//   //   return Inner() + c;
// }

// console.log(Outer());

// ----------------------------------------------------

// RECURSION
// let number = 2;

// function square(number) {
//   console.log(number);
//   const num = number * number;
//   if (num < 100) {
//     square(num);
//   }
// }

// square(2);

// ----------------------------------------------------
// function sum(a: number, b: number) {
//   return a + b
// }

// const sum1 = sum(1, 5)
// console.log(sum(1, 2))
// console.log(sum1)
// ----------------------------------------------------
// FUNCTION EXPRESSION
// const sum = (a: number, b: number): number => a + b
// console.log(sum(2, 3))

// const someF = (a: number) => a * 2
// console.log(someF(2))
// ----------------------------------------------------
// МЕТОДЫ МАССИВА
// const arr: number[] = [1, 2, 3, 4, 5]
// function multiply(item: number): number {
//   return item * 2
// }

// const arr2: number[] = arr.map(multiply)
// const arr2: number[] = arr.map((item, index: number, orig: number[]) => {
//   if (index !== 3) {
//     return item *= 2
//   }
//   orig.push(1)
//   return item
// })

// console.log(arr2)
// console.log(arr)

// const res = arr.reduce((acc: number, val: number) => {
//   return acc + val
// }, 0)

// console.log(res)
