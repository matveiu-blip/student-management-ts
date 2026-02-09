type Student = {
  id: number
  name: string
  age: number
  grades: number[]
  hobby?: string
}

const students: Student[] = [
  { id: 1, name: "Alex", age: 20, grades: [5, 4, 5], hobby: "Football" },
  { id: 2, name: "Maria", age: 19, grades: [4, 4, 5] },
  { id: 3, name: "John", age: 21, grades: [3, 4, 4], hobby: "Gaming" },
  { id: 4, name: "Anna", age: 18, grades: [5, 5, 5], hobby: "Drawing" },
  { id: 5, name: "Tom", age: 22, grades: [4, 3, 4] }
]


function addStudent(student: Student): void {
  const exists = students.some(s => s.id === student.id)

  if (exists) {
    console.log("Student with this ID already exists")
    return
  }

  students.push(student)
}

function findTopStudent(students: Student[]): Student {
  let topStudent = students[0]

  for (const student of students) {
    if (student.grades.length > topStudent.grades.length) {
      topStudent = student
    }
  }

  return topStudent
}

function updateStudentHobby(id: number, hobby: string): void {
  const student = students.find(s => s.id === id)

  if (!student) {
    console.log("Student not found")
    return;
  }

  student.hobby = hobby
}


addStudent({
  id: 6,
  name: "Kate",
  age: 20,
  grades: [5, 4, 5],
  hobby: "Music"
});

console.log("All students:", students)

const topStudent = findTopStudent(students)
console.log("Top student:", topStudent)

updateStudentHobby(2, "Reading")
console.log("Updated students:", students)

updateStudentHobby(99, "Nothing")
