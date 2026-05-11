/*
alert('Hello, World!')
let reply = confirm('배경 이미지를 변경하시겠습니까?')
console.log(reply)
document.writeln('배경 이미지 바꾸기? ' + reply + '<br>')
*/
/*
let name = prompt('이름을 입력하세요', '홍길동')
console.log(name)
document.writeln('당신의 이름은 <h1>' + name + '입니다.<br>')

let 한글 = '안녕하세요'
console.log(한글)
let let1 = 19

let a, b, c
let newName, total_area, totalArea
const PI = 3.14

var currentYear = 2026
currentYear = '2026년'

let birthYear = 2000
birthYear = '2000년'
let birthYear1
birthYear1 = '2000년'

const PI = 3.14
PI = 3.141592

let season = ['봄', '여름', '가을', '겨울']
console.log(season[1])
let date = new Date()
console.log(date)

let today = 10 + name
console.log(today)
console.log(typeof name)
*/
/*
var n1 = 15 / 2
var n2 = 15 % 2
console.log(n1, n2)
*/
//let userNumber = prompt('숫자를 입력하세요')
/*
if (userNumber != null) {
  // if (userNumber % 3 == 0) alert('3의 배수입니다.')
  // else alert('3의 배수가 아닙니다.')

  userNumber % 3 == 0 ? alert('3의 배수입니다.') : alert('3의 배수가 아닙니다.')
} else alert('숫자를 입력하지 않았습니다.')
*/
// let n = prompt('숫자를 입력하세요')
// let nsg = ''

// if (n != null) {
//   let nFact = 1
//   let i = 1
//   while (i <= n) {
//     nFact *= i
//     i++
//   }
//   nsg = n + '! = ' + nFact
// } else nsg = '숫자를 입력하지 않았습니다.'

// document.write(nsg)

// const person = {
//   firstName: 'John',
//   lastName: 'Doe',
//   age: 30,
//   hobbies: ['reading', 'traveling', 'coding'],
//   address: {
//     street: '123 Main St',
//     city: 'Anytown',
//     state: 'CA',
//   },
// }

// person.address.city = 'Seoul'
// person.email = 'john.doe@example.com'

// console.log(person)

// const todos = [
//   { id: 1, text: 'Buy groceries', isCompleted: false },
//   { id: 2, text: 'Clean the house', isCompleted: true },
//   { id: 3, text: 'Pay bills', isCompleted: false },
//   { id: 4, text: 'Finish project', isCompleted: true },
//   { id: 5, text: 'Call mom', isCompleted: false },
// ]

//console.log(todos[1].text);

// for(let i = 0; i < todos.length; i++) {
//   console.log(todos[i].text);
// }

// for(let a of todos) {
//   console.log(a.text);
// }

// todos.forEach(function (todo) {
//   console.log(todo.text)
// })

// const todoText = todos.map(function (todo) {
//   return todo.text
// })
// console.log(todoText)

// const todoCompleted = todos.filter(function (todo) {
//   return todo.isCompleted === true
// })
// console.log(todoCompleted)

// const todoCompletedText = todos
//   .filter(function (todo) {
//     return todo.isCompleted === true
//   })
//   .map(function (todo) {
//     return todo.text
//   })
// console.log(todoCompletedText)

// function addNums(a = 1, b = 2) {
//   return a + b
// }

// const addNums2 = (n1 = 1, n2 = 2) => {
//   return n1 + n2
// }

const addNums = (n1) => n1 + 5

// console.log(addNums(5, 10))
console.log(addNums(3))

// const now = new Date();

function Person(firstName, lastName, dob) {
  this.firstName = firstName
  this.lastName = lastName
  this.dob = dob
}

const person1 = new Person('John', 'Doe', '1990-01-01')
const person2 = new Person('Jane', 'Smith', '1995-05-15')
console.log(person1)
console.log(person2)
