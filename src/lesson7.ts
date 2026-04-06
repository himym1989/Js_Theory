import { exportName as myName } from './myFirstFile.ts'
// function Person(nameVal: string, ageVal: number): { name: string; age: number; greet: () => string } {
//   return {
//     name: nameVal,
//     age: ageVal,
//     greet() { return `Hello ${this.name}` },
//   }
// }

// const person1 = Person('lena', 36)
// console.log(person1.name)
// console.log(person1.age)
// console.log(person1.greet())

// const person2 = Person('Vlad', 36)
// console.log(person2.name)
// console.log(person2.age)
// console.log(person2.greet())

// CREATING CLASSES
class Person {
  #name: string

  constructor(name: string) {
    this.#name = name
  }

  greet() {
    return `Hello, ${this.#name}`
  }

  get name() {
    return this.#name
  }

  set name(val: string) {
    this.#name = val
  }

  hobby(favActivity: string) {
    return `My hobby is ${favActivity}`
  }

  static someStatucMethod() {
    console.log('static method')
  }
}

const person1 = new Person('Vlad')
person1.name = 'Olena'
console.log(person1.name)
console.log(person1.greet())
console.log(person1.hobby('JS'))
Person.someStatucMethod()

console.log(myName)
