// Promise

// Javascript: I promise you a result
// return type: Promise<Type>
// It needs some time to process
// Example find someone in database, 10M, it takes sometimes
// const person = db.find("loadingdev") // return type Promise
/**
 * person.age
 * person.DOB
 * person.name
 */

// class : dicate what an object look like
// const ob = new Object({
//     name: "KK"
// })
// const ob1 = {
//     name: "KK"
// }

const { students } = require('./students')

const db = {
    find: (name) => {
        return new Promise((resolve, reject) => {
            // When the operation is successful
            // DB lgoic
            setTimeout(() => {
                if (name.includes("1")) {
                    reject("No name should include number")
                } else {
                    const person = students.find((value) => {
                        return value.name == name
                    })
                    resolve(person)
                }
            }, 1000)
        })
    }
}

// const person = db.find("loadingdev")
// console.log("hey")
// person.then((result) => {
//     console.log(result)
// }).catch((reason) => {
//     console.log(reason)
// })
// console.log("Execute till this line1")
// console.log("Execute till this line2")
// console.log("Execute till this line3")
// console.log("Execute till this line4")

async function main() {
    try {
        const person = await db.find("loadingdev")
    } catch (err) {
        console.log(err)
    }
}

main()