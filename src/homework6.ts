const cars = {
  firstCar: {
    name: '',
    model: '',
    year: 1989,
    color: '',
  },
  secondCar: {
    name: '',
    model: '',
    year: 1989,
    color: '',
  },
  thirdCar: {
    name: '',
    model: '',
    year: 1989,
    color: '',
  },
}

const room = {
  height: 3,
  tv: 'samsung',
  big: true,
}

for (const el in room) {
  console.log(el)
}
const values = Object.values(room)

values.forEach(value => console.log(value))

console.log(`Type of "big": ${typeof room.big}`)
console.log(`Length of tv value: ${room.tv.length}`)
room.tv = room.tv.toUpperCase()
console.log(room.tv)
room.tv = 'LG'
console.log(room.tv)

function printDog(name: string, legs: number, color: string) {
  console.log(`This ${color} ${name} has ${legs} legs`)
}
printDog('dog', 4, 'yellow')

const person = {
  name: 'John',
  age: 30,
  city: 'New York',
}

for (let key in person) {
  console.log(key)
}

// const person2 = {
//   name: 'John',
//   age: 30,
//   occupation: 'Engineer',
//   sayHello() {
//     console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`)
//   },
// }
// person2.sayHello()

const developers = [
  { firstName: 'Emma', lastName: 'Z.', country: 'Netherlands', age: 29, language: 'Ruby' },
  { firstName: 'Peter', lastName: 'B.', country: 'Poland', age: 48, language: 'Javascript' },
  { firstName: 'Natasha', lastName: 'P.', country: 'Mexico', age: 25, language: 'C#' },
  { firstName: 'Josh', lastName: 'A.', country: 'USA', age: 26, language: 'C#' },
  { firstName: 'Augusto', lastName: 'C.', country: 'Spain', age: 32, language: 'Java' },
  { firstName: 'Lei Mi', lastName: 'S.', country: 'China', age: 52, language: 'Fortran' },
  { firstName: 'Mikey', lastName: 'L.', country: 'New Zealand', age: 30, language: 'Node' },
]

const jsGuys = developers.filter((dev) => { return dev.language === 'Javascript' })
console.log(jsGuys.length > 0)


const desserts = [
        { name: "Пирожное", price: 65 },
        { name: "Мороженое", price: 35 },
        { name: "Торт Наполеон", price: 250 },
        { name: "Песочное Печенье", price: 50 },
        { name: "Пудинг", price: 80 },
        { name: "Фруктовый Тарт", price: 40 },
        { name: "Желе Земляничное", price: 40 },
        { name: "Вафли Шоколадные", price: 36 },
        { name: "Булочка с Изюмом", price: 28 }
    ];

    desserts.sort((a,b) => return )