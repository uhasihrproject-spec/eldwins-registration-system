const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

let students = JSON.parse(localStorage.getItem("students")) || [];

// REGISTER STUDENT
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const student = {
      name: name.value,
      email: email.value,
      id: studentId.value,
      course: course.value
    };

    students.push(student);
    localStorage.setItem("students", JSON.stringify(students));

    alert("Student Registered Successfully");
    form.reset();
  });
}

// DISPLAY STUDENTS
function displayStudents() {
  if (!table) return;

  table.innerHTML = "";

  students.forEach((student, index) => {
    table.innerHTML += `
      <tr>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.id}</td>
        <td>${student.course}</td>
        <td>
          <button class="delete-btn" onclick="deleteStudent(${index})">
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}

// DELETE STUDENT
function deleteStudent(index) {
  if (confirm("Are you sure you want to delete this student?")) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
  }
}

displayStudents();
