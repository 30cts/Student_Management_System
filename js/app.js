document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('studentForm');
  const tableBody = document.getElementById('studentTableBody');

  function renderTable() {
    tableBody.innerHTML = '';
    const students = manager.getStudents();

    students.forEach((student) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.phone}</td>
        <td>${student.course}</td>
        <td>
          <button onclick="handleDelete('${student.id}')" style="background-color: #dc3545;">Delete</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const course = document.getElementById('course').value;

    if (validateStudentInput(name, email, phone, course)) {
      const newStudent = {
        id: Date.now().toString(),
        name,
        email,
        phone,
        course
      };

      manager.addStudent(newStudent);
      form.reset();
      renderTable();
    }
  });

  window.handleDelete = (id) => {
    manager.deleteStudent(id);
    renderTable();
  };

  renderTable();
});