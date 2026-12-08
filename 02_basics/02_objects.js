// Destructure of Object

const course = {
    coursename: "Js in Hindi",
    price: "999",
    courseInstructor: "Sayandip"
}

course.courseInstructor

const {courseInstructor} = course
console.log(courseInstructor)

const {courseInstructor: insta} = course
console.log(insta)

// JSON Stucture
// {
//     "name": "Sayandip"
//     "coursename": "JS in Hindi"
//     "price": "Free"
// }

