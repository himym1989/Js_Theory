// function greetings(name: string) {
//   console.log(`hello, ${name}`)
// }

// greetings('Lena')

// let person: { name: string, age?: number }

// person = {
//   name: 'Lena',
//   age: 36,
// }

// console.log(person.name)

// person = {
//   name: 'vasya',
// }

// console.log(person.name)

// const person2: { name: string } = {
//   name: "Lena"
// };

// let likesBirds = 'likes birds'
type User = {
  name?: string
  age: number
  likesBirds: boolean
//   [key: string]: any
}

// type User2 = Omit<User, 'name'>
type User2 = User

const user: User2 = {
  age: 36,
  likesBirds: true,

}

console.log(user.likesBirds)
console.log('address' in user)

const user1 = {
  userInfo: {
    name: 'Lena',
    age: 36,
    address: {
      city: 'Krop',
      country: 'ukraine',
    },
  },
  occupation: 'QA',
}

// console.log(user1?.userInfo?.address?.house)
let a = 10
const obj = {
  a: 1,
  b: 2,
  c: 3,
  greetings() {
    return `Hello ${this.a}`
  },
  someF() {
    return this.greetings()
  },

  increment2() { return this.a + 1 },
}
console.log(typeof obj)

for (const key in obj) {
  console.log(key)
  // @ts-expect-error ...
  console.log(obj[key])

  console.log(obj[key as keyof typeof obj])
}

const arrKeys = Object.keys(obj)
console.log(arrKeys)

const arrValues = Object.values(obj)
console.log(arrValues)

const arrEntries = Object.entries(obj)
console.log(arrEntries)
console.log(obj.greetings())
console.log(obj.someF())
console.log(obj.increment2())

const source = {
  greet(name: string) {
    return `Hello, ${name}`
  },
}

let target = {
//   greet: source.greet,
} as typeof source
Object.assign(target, source)

console.log(source.greet('lena'))
console.log(target.greet('vlad'))

target = [1,2,3]
console.log(target)