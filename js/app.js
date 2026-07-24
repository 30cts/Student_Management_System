document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('studentForm') || document.getElementById('student-form');
  const tableBody = document.getElementById('studentTableBody');
  const saveBtn = document.getElementById('saveBtn') || document.getElementById('save-btn');
  let editingStudentId = null; // Stores ID when in edit mode

  // 1. Render Table Rows
  function renderTable(data = manager.getStudents()) {
    if (!tableBody) return;
    tableBody.innerHTML = '';

    if (data.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;">No students found.</td></tr>`;
      return;
    }

    data.forEach((student) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.phone}</td>
        <td>${student.course}</td>
        <td>
          <div class="action-btns">
            <button class="edit-btn" onclick="handleEdit('${student.id}')">Edit</button>
            <button class="delete-btn" onclick="handleDelete('${student.id}')">Delete</button>
          </div>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  // 2. Add / Edit Student Form Submit Handler
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = (document.getElementById('name') || document.getElementById('fullName'))?.value.trim() || '';
      const email = document.getElementById('email')?.value.trim() || '';
      const phone = document.getElementById('phone')?.value.trim() || '';
      const course = document.getElementById('course')?.value || '';

      if (validateStudentInput(name, email, phone, course)) {
        if (editingStudentId) {
          // Update existing student
          manager.updateStudent(editingStudentId, { name, email, phone, course });
          editingStudentId = null;
          if (saveBtn) saveBtn.textContent = 'Save Student';
        } else {
          // Create new student
          const newStudent = {
            id: Date.now().toString(),
            name,
            email,
            phone,
            course
          };
          manager.addStudent(newStudent);
        }

        form.reset();
        renderTable();
      }
    });
  }

  // 3. Edit Handler (Loads data into form for editing)
  window.handleEdit = (id) => {
    const student = manager.getStudents().find(s => s.id === id);
    if (!student) return;

    const nameInput = document.getElementById('name') || document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const courseInput = document.getElementById('course');

    if (nameInput) nameInput.value = student.name;
    if (emailInput) emailInput.value = student.email;
    if (phoneInput) phoneInput.value = student.phone;
    if (courseInput) courseInput.value = student.course;

    editingStudentId = id;
    if (saveBtn) saveBtn.textContent = 'Update Student';
  };

  // 4. Delete Handler
  window.handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this student record?")) {
      manager.deleteStudent(id);
      renderTable();
    }
  };

  // 5. Search / Filter Handler
  window.filterStudents = () => {
    const query = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const filtered = manager.getStudents().filter(student => 
      student.name.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query)
    );
    renderTable(filtered);
  };

  // Initial table render
  renderTable();
  // Function to filter students by Name OR Course
window.handleSearch = function () {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
  const allStudents = manager.getStudents();

  // Filter list matching Name OR Course
  const filteredStudents = allStudents.filter(student => {
    const nameMatch = student.name.toLowerCase().includes(searchTerm);
    const courseMatch = student.course.toLowerCase().includes(searchTerm);
    return nameMatch || courseMatch;
  });

  // Re-render table with filtered array
  renderTable(filteredStudents);
};
// Universal function to display toast notifications
function showNotification(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerText = message;

  container.appendChild(toast);

  // Automatically remove toast element after 3 seconds
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Example usage inside your code:
// showNotification("Student saved successfully!", "success");
// showNotification("Student record deleted!", "danger");
});