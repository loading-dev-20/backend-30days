// Destruction - Destroy // Popular syntax in frontend
// Destruction assignment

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

// const { age, first_name, educations: [obj, obj2], } = person
// console.log(obj, obj2)
// const { educations, ...newPerson } = person

// // Real work flow
// // const ppiu = educations.find((ele) => {
// //     return ele.school == "PPIU"
// // })
// // console.log(ppiu)
// console.log(newPerson)

// Destruction in array
let salary = [100, 150, 210, 220, 250, 300, 400, 500, 600, 700]

const [firstSalary, ...theRest] = salary
console.log(salary)