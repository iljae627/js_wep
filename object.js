let numbers = new Array(5)
numbers = [1, 2, 3, 4, 5]
console.log(numbers)

let numbers1 = numbers.push(11, 12, 13)
console.log(numbers1)
console.log(numbers)
let numbers2 = numbers.unshift(0)
console.log(numbers2)
console.log(numbers)

let poped = numbers.pop()
console.log(poped)
console.log(numbers)

let shifted = numbers.shift()
console.log(shifted)
console.log(numbers)

// let numbers1 = ['하나', '둘', '셋', '넷', '다섯']
// console.log(numbers1.length)

// let conbinent = numbers.concat(numbers1)
// console.log(conbinent)

// let joined = numbers1.join('-')
// console.log(joined)

// for (let i = 0; i < numbers1.length; i++) {
//   document.writeln(numbers1[i] + '<br>')
// }
