// Array is a special type of object designed to store an ordered collection of values, known as elements, under a single variable name.
// Un the command and use console.log to see the result.

// const my_money = [0, 20, 30, 40, 50, 40, 20, 70] // Array
// // Index 0 1 2 3 4 5 6 7
// my_money.push(12) // push element into array
// console.log(my_money) // show index
// my_money.pop() // delete the last element in array
// console.log("The 6th index is:", my_money[6] + my_money[7]) // calculator index in array
// my_money.shift() // using to cut the first index in array
// console.log(my_money.toString())// index in array to string
// console.log(my_money.length) // index in array to length

let motor = ["Click", "wave", "icon", "Dream", "ADV"]

let index_to_delete = 2
const new_motor = motor.slice(0, index_to_delete)
const new_motor2 = motor.slice(index_to_delete + 1)
// console.log(new_motor)
// console.log(new_motor2)
// concat
motor = new_motor.concat(new_motor2)
// console.log(motor)

let salary = [100, 150, 210, 220, 250, 300, 400, 500, 600, 700]

// for (initialization, condition, increment)
let sum = 0
for (let i = 0; i < salary.length; i++) {
    sum = sum + salary[i]
    // console.log(i, "Hello")
}
console.log("Total Salary =", sum, "$")

