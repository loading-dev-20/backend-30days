// Advanced Javascript
// Array Method
// Method, function, Routine, Subroutine

let salary = [100, 150, 210, 220, 250, 300, 400, 500, 600, 700]
let salary2 = [150, 234, 345, 567, 890, 999]
let salary3 = [170, 260, 350, 580, 900, 1000]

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
// console.log(new_salary.length)
// new_salary.copyWithin(9, 0)
// console.log(new_salary.length)


// console.log(new_salary.toString())

// Loop inside array 
// function processArray(element) {
//     let sum = 0
//     sum += element
//     console.log(sum)
// }

new_salary.forEach((ele) => {
    console.log(ele)
})
// Very Common syntax
// arrow function

