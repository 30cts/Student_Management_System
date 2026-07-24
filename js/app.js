document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('studentForm') || document.getElementById('student-form');
  const tableBody = document.getElementById('studentTableBody');

  // Function to render all students in the HTML table
  function renderTable() {
    if (!tableBody) return;
    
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
          <button onclick="handleDelete('${student.id}')" style="background-color: #dc3545; width: auto; padding: 0.4rem 0.8rem;">Delete</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  // Handle Form Submission with Validation & Saving
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get values dynamically depending on input IDs
      const name = (document.getElementById('name') || document.getElementById('fullName'))?.value || '';
      const email = document.getElementById('email')?.value || '';
      const phone = document.getElementById('phone')?.value || '';
      const course = document.getElementById('course')?.value || '';

      // Run Phase 8 Validation
      if (validateStudentInput(name, email, phone, course)) {
        const newStudent = {
          id: Date.now().toString(),
          name,
          email,
          phone,
          course
        };

        // Add to manager & save to localStorage
        manager.addStudent(newStudent);
        
        // Reset form & update table view
        form.reset();
        renderTable();
      }
    });
  }

  // Global delete handler for the delete button
  window.handleDelete = (id) => {
    manager.deleteStudent(id);
    renderTable();
  };

  // Initial table render on page load
  renderTable();
});