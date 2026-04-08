class Song {
  #_author: string
  #_name: string

  constructor(name: string, author: string) {
    this.#_name = name
    this.#_author = author
  }

  get author() {
    return this.#_author
  }

  set author(writer) {
    this.#_author = writer
  }
}

const song = new Song('OE', 'Na nebi')
console.log(song.author)

class Shape1 {
  #name: string
  #sides: number
  #sideLength: number

  constructor(name: string, sides: number, sideLength: number) {
    this.#name = name
    this.#sides = sides
    this.#sideLength = sideLength
  }

  calcPerimeter(): number {
    return this.#sideLength * this.#sides
  }

  get name() {
    return this.#name
  }
}

const square = new Shape1('square', 4, 5)
console.log(square.calcPerimeter())
console.log(square.name)

const triangle = new Shape1('triangle', 3, 3)
console.log(triangle.calcPerimeter())
console.log(triangle.name)
