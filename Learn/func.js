// Reuseble code with specfic responsibility
// To use function, we need to make function call.
// 4 type of functions:

// 1 - No paramaters with return,
// 2 - No parematers No return,
// 3 - Have parameters No return,
// 4 - Have parameters with return

// 1. Function No parameters with return
function do_something_with_parematers(x) {
    console.log("Hello world", x)
    console.log("my name is loadingdev", x)
    return "Hello world" + x
}
const a = do_something_with_parematers(true)
console.log(a)

// 2. Function No parameters No return
function do_something_without_parematers() {
    console.log("Hello world")
    console.log("my name is loadingdev")
}
do_something_without_parematers()

// 3. Function Have parameters No return
function intrduce(name, age) {
    console.log("Hello world")
    console.log("My name is " + name)
    console.log("I am " + age + " years old")
}
intrduce("loadingdev", 20)

// 4. Function Have parameters Have return
function add_numbers(a, b) {
    let total = a + b
    return total
}
let result = add_numbers(90, 8)
console.log("The result is " + result)
