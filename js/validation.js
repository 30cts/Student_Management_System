function validateStudentInput(name, email, phone, course) {
  if (!name.trim() || !email.trim() || !phone.trim() || !course) {
    alert("All fields are required!");
    return false;
  }
  
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address!");
    return false;
  }

  return true;
}