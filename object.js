// Person
// age , first_name, last_name, height, weight 
// Properties of object

// Object
exports.educations[
    { school: "Chhbar ampov", year: 2020 },
    { school: "PPIU", year: 2025 }
]
const person = {
    age: 22,
    first_name: "Loading",
    last_name: "dev",
    height: 167,
    weight: 57,
    educations: [
        { school: "Chhbar ampov", year: 2020 },
        { school: "PPIU", year: 2025 }
    ],
    married: false,
    // Using function in object.
    fullname: function () {
        return this.first_name + " " + this.last_name
    },

    edu_background: function () {
        // return all school name saparated by ,
        // Chhbar ampov, PPIU, Cambodia
        // Chhbar ampov - 2020 ,PPIU - 2025 ,Cambodia - 2026
        let all_schools = ""
        for (let i = 0; i < this.educations.length; i++) {
            if (i == this.educations.length - 1) {
                all_schools += `${this.educations[i].school} - ${this.educations[i].year}`
            } else {
                all_schools += `${this.educations[i].school} - ${this.educations[i].year} ,`
            }
        }
        return all_schools
    }
}
// Declare empty object
// How to add education background in educations
person.educations[0].year = 2024
person.educations.push({ school: "Cambodia", year: 2026 }) // push new array into object

// 2 ways to access properties
// object.property
// object["property"]

// console.log(person.age)
// console.log[person.age]

// Call function to show to show output
// console.log(person.fullname())
// console.log(person.edu_background())

// Show the output
// console.log(person.educations)
exports.person = person
// module.exports = { person, educations }
