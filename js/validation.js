function validateStudent(student){

    if(student.name==="") return false;

    if(student.email==="") return false;

    if(student.phone==="") return false;

    if(student.course==="") return false;

    return true;

}