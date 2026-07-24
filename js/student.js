class StudentManager {
  constructor() {
    this.students = JSON.parse(localStorage.getItem('students')) || [];
  }

  saveToStorage() {
    localStorage.setItem('students', JSON.stringify(this.students));
  }

  addStudent(student) {
    this.students.push(student);
    this.saveToStorage();
  }

  getStudents() {
    return this.students;
  }

  deleteStudent(id) {
    this.students = this.students.filter(s => s.id !== id);
    this.saveToStorage();
  }

  // Phase 9 Addition: Update student by ID
  updateStudent(id, updatedData) {
    this.students = this.students.map(student => {
      if (student.id === id) {
        return { ...student, ...updatedData };
      }
      return student;
    });
    this.saveToStorage();
  }
}

const manager = new StudentManager();

