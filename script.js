
let students = JSON.parse(localStorage.getItem("students")) || [];

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents() {
    let studentList = document.getElementById("studentList");
    studentList.innerHTML = "";

    let searchInput = document.getElementById("searchInput");
    let searchText = searchInput.value.toLowerCase();

    students.forEach((student, index) => {

        if (!student.name.toLowerCase().includes(searchText)) {
            return;
        }

        let item = document.createElement("p");

        let name = document.createElement("span");
        name.className = "student-name";
        name.textContent = student.name;

        let roll = document.createElement("span");
        roll.className = "student-roll";
        roll.textContent = student.roll;

        item.append("Name: ", name, " | Roll Number: ", roll);

        let editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editStudent(index);

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteStudent(index);

        item.append(editButton, deleteButton);
        studentList.appendChild(item);
    });

    document.getElementById("studentCount").textContent = students.length;
}

function addStudent() {
    let nameInput = document.querySelector('input[placeholder="Enter Student Name"]');
    let rollInput = document.querySelector('input[placeholder="Enter Roll Number"]');

    let name = nameInput.value.trim();
    let roll = rollInput.value.trim();

    if (name === "" || roll === "") {
        alert("Please enter student details!");
        return;
    }

    students.push({ name: name, roll: roll });

    saveStudents();
    displayStudents();

    nameInput.value = "";
    rollInput.value = "";
}

function editStudent(index) {
    let newName = prompt("Enter new student name:", students[index].name);

    if (newName === null || newName.trim() === "") return;

    let newRoll = prompt("Enter new roll number:", students[index].roll);

    if (newRoll === null || newRoll.trim() === "") return;

    students[index] = {
        name: newName.trim(),
        roll: newRoll.trim()
    };

    saveStudents();
    displayStudents();
}

function deleteStudent(index) {
    students.splice(index, 1);
    saveStudents();
    displayStudents();
}

displayStudents();

document.getElementById("searchInput").addEventListener("input", displayStudents);
