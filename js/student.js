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
}

const manager = new StudentManager();