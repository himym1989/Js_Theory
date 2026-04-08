// const timeoutId = setTimeout((): void => {
//   console.log('hello')
//   clearTimeout(timeoutId)
//   console.log('hello2')
// }, 3000)
// console.log('world')

// let i =  0

// const intervalId = setInterval((): void => {
//   if (i === 3) {
//     clearInterval(intervalId)
//   }
//   console.log(i)
//   i++
// }, 2000)

console.log('Start')

const promise = new Promise((success, failure) => {
  setTimeout((): void => {
    console.log('Completed successfully')
  }, 5000)
})
console.log('Finish')
