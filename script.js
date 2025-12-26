let employees = [];
let editIndex = null;

const form = document.getElementById("employeeForm");
const tableBody = document.getElementById("employeeTable");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const employee = {
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    jobTitle: document.getElementById("jobTitle").value,
    role: document.getElementById("role").value,
    description: document.getElementById("description").value,
  };

  if (editIndex !== null) {
    employees[editIndex] = employee;
    editIndex = null;
  } else {
    employees.push(employee);
  }

  displayEmployees();
  form.reset();
});

function displayEmployees() {
  tableBody.innerHTML = "";

  employees.forEach((emp, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${emp.firstName}</td>
        <td>${emp.lastName}</td>
        <td>${emp.jobTitle}</td>
        <td>${emp.role}</td>
        <td>${emp.description}</td>
        <td class="actions">
          <button onclick="editEmployee(${index})">Edit</button>
          <button onclick="deleteEmployee(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function editEmployee(index) {
  const emp = employees[index];

  document.getElementById("firstName").value = emp.firstName;
  document.getElementById("lastName").value = emp.lastName;
  document.getElementById("jobTitle").value = emp.jobTitle;
  document.getElementById("role").value = emp.role;
  document.getElementById("description").value = emp.description;

  editIndex = index;
}

function deleteEmployee(index) {
  employees.splice(index, 1);
  displayEmployees();
}
