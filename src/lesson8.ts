class Car {
  private _name: string
  constructor(name: string) {
    this._name = name
  }

  get name(): string {
    return this._name
  }
}

class Color extends Car {
  private _color: string
  constructor(name: string, color: string) {
    super(name)
    this._color = color
  }

  get color() {
    return this._color
  }
}

const car1 = new Color('Toyota', 'red')
console.log(
  car1.name,
)
console.log(
  car1.color,
)

class Type extends Color {
  private _type: string
  constructor(name: string, color: string, type: string) {
    super(name, color)
    this._type = type
  }

  get type() {
    return this._type
  }
}

const car2 = new Type('BMW', 'black', 'sometype')

// console.log(car2.name)
// console.log(car2.color)
// console.log(car2.type)

abstract class SomeClass {
  abstract doSmth(): void
}

abstract class Shape extends SomeClass {
  abstract draw(): string
}

class Circle extends Shape {
  doSmth(): void {
    console.log('i am doing smth')
  }

  radius: number
  constructor(radius: number) {
    super()
    this.radius = radius
  }

  draw(): string {
    return `Draw a cicle with radius + ${this.radius}`
  }
}

const circle = new Circle(5)
console.log(circle.draw())
circle.doSmth()
