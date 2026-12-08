// Advanced Javascript
// Array Method
// Method, function, Routine, Subroutine

let salary = [100, 150, 210, 220, 250, 300, 400, 500, 600, 700]
let salary2 = [150, 234, 345, 567, 890, 999]
let salary3 = [170, 260, 350, 580, 900, 999]

// Delete the last element
// salary.pop()

// Delete the first element
// salary.shift()

// // Insert at the front
// salary.unshift(99)

// // Accessing element salary[0] - 99
// console.log(salary[0])

// Combining Array - merging array - concat

const new_salary = salary.concat(salary2, salary3)

// new_salary.copyWithin(3, 0, 1)
// // console.log(new_salary.length)
// new_salary.copyWithin(9, 0)
// console.log(new_salary.length)


// console.log(new_salary.toString())

// // Loop inside array
// function processArray(element) {
//     let sum = 0
//     sum += element
//     // console.log(sum)
// }

// Function call
// function callB(ele, index, array) {
//     console.log(`Element: ${ele} Index: ${index}`)
//     console.log(array)
//}
// new_salary.forEach(callB)
// Very Common syntax
// arrow function

// sort with string and can also do with number too
// const animals = ["Cat", "Ant", "Bee", "Dog"]
// animals.sort()

// console.log(animals.join("|"))

// // Revers
// animals.reverse()
// console.log(animals.join("|"))


// find method

const people = [
    { name: "BrothyDrift", age: 25 },
    { name: "BrohourTrade", age: 25 },
    { name: "Brohongcoding", age: 25 }
]
// Get all objects from an array with age > 17
const peopleWith17Plus = people.filter((ele) => {
    return ele.age >= 17
})
// Find with age of 25
const peopleWith25 = people.find((ele) => {
    return ele.age == 25
})
// console.log(peopleWith25)
// console.log(peopleWith17Plus)
// console.log(new_salary.join(' '))
const doubleSalary = new_salary.map((ele) => {
    return ele * 2
})
const question = new_salary + doubleSalary

// console.log(doubleSalary)

// console.log(typeof (question))
// forEach, just focus on loop
// map, perform computation on each element

// some
const isTherePersonAge15 = people.some((ele) => {
    return ele.age == 15
})
console.log(isTherePersonAge15)
