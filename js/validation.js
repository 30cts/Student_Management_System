// Function to validate student form inputs
function validateStudentInput(name, email, phone, course) {
  // 1. Required fields check
  if (!name.trim() || !email.trim() || !phone.trim() || !course) {
    alert("Please fill in all required fields!");
    return false;
  }

  // 2. Email validation (Regex pattern)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.trim())) {
    alert("Please enter a valid email address (e.g., user@example.com)!");
    return false;
  }

  // 3. Phone validation (10-digit number check)
  const phonePattern = /^[0-9]{10}$/;
  if (!phonePattern.test(phone.trim())) {
    alert("Please enter a valid 10-digit phone number!");
    return false;
  }

  return true;
}