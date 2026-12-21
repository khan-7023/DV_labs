const fs = require('fs');

const students = JSON.parse(fs.readFileSync('students.json', 'utf8'));
const summary = JSON.parse(fs.readFileSync('summary.json', 'utf8'));

// 1. Number of students
console.log('Students:', students.length);

// 2. Names of students whose Average is below 60
const lowAverageStudents = students.filter(s => s.Average < 60).map(s => s.Name);
console.log('Average below 60:', lowAverageStudents);

// 3. Section with highest average in Python and its value
const bestPythonSection = [...summary].sort((a, b) => b.Python - a.Python)[0];
console.log('Best in Python:', bestPythonSection.Section, bestPythonSection.Python);
