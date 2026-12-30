const employees = [
    { id: 1, name: "Megha", salary: 30000, active: true },
    { id: 2, name: "Priya", salary: 40000, active: false },
    { id: 3, name: "Kumar", salary: 35000, active: true },
    { id: 4, name: "Tanvi", salary: 50000, active: true },
    { id: 5, name: "Ravi", salary: 25000, active: false }
];

const activeEmployees = employees.filter(
    employee => employee.active
);

const employeeDetails = activeEmployees.map(employee => ({
    name: employee.name,
    salary: employee.salary
}));


const sortedEmployees = [...activeEmployees].sort(
    (a, b) => b.salary - a.salary
);


const totalSalary = activeEmployees.reduce(
    (total, employee) => total + employee.salary,
    0
);


document.getElementById("employeeList").innerHTML =
    employeeDetails.map(employee => `
        <div class="employee">
            <strong>${employee.name}</strong>
            <p>Salary: ₹${employee.salary.toLocaleString("en-IN")}</p>
        </div>
    `).join("");


document.getElementById("sortedList").innerHTML =
    sortedEmployees.map(employee => `
        <div class="employee">
            ${employee.name} - ₹${employee.salary.toLocaleString("en-IN")}
        </div>
    `).join("");


document.getElementById("totalSalary").textContent =
    "₹" + totalSalary.toLocaleString("en-IN");

console.log("Original array:", employees);
