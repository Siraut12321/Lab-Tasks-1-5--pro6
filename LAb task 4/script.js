
const users = [
    { name: "Alice", courses: ["Math", "Science", "English"] },
    { name: "Bob", courses: ["Math", "Art"] },
    { name: "Charlie", courses: ["Science", "Math", "History"] },
    { name: "David", courses: ["Math", "English"] },
    { name: "Eve", courses: ["Art", "Science"] }
];

// Object to store course counts
let courseCount = {};

// 1️⃣ Count how many users are enrolled in each course
for (let i = 0; i < users.length; i++) {
    let courses = users[i].courses;

    for (let j = 0; j < courses.length; j++) {
        let courseName = courses[j];

        if (courseCount[courseName]) {
            courseCount[courseName]++;
        } else {
            courseCount[courseName] = 1;
        }
    }
}

// 2️⃣ Display each course with number of students
for (let course in courseCount) {
    console.log(course + ": " + courseCount[course] + " students");
}

// 3️⃣ Find most popular course
let maxCourse = "";
let maxCount = 0;

for (let course in courseCount) {
    if (courseCount[course] > maxCount) {
        maxCount = courseCount[course];
        maxCourse = course;
    }
}

console.log("Most popular course: " + maxCourse + " with " + maxCount + " students");