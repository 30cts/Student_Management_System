const form = document.getElementById("studentForm");

const table = document.getElementById("studentTable");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const student = {

        name:document.getElementById("name").value,

        email:document.getElementById("email").value,

        phone:document.getElementById("phone").value,

        course:document.getElementById("course").value

    };

    if(!validateStudent(student)){

        alert("Please fill all fields");

        return;

    }

    students.push(student);

    renderStudents();

    form.reset();

});

function renderStudents(){

    table.innerHTML="";

    students.forEach(student=>{

        table.innerHTML+=`

        <tr>

            <td>${student.name}</td>

            <td>${student.email}</td>

            <td>${student.phone}</td>

            <td>${student.course}</td>

        </tr>

        `;

    });

}