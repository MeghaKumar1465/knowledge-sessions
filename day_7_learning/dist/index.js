"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Employee object
const employee1 = {
    id: 101,
    name: "Megha",
    age: 21,
    department: {
        id: 1,
        name: "IT",
        location: "Bangalore",
    },
    email: "megha@gmail.com",
    salary: 50000,
    role: "Developer",
};
const employee2 = {
    id: 102,
    name: "Rohit",
    age: 25,
    department: {
        id: 2,
        name: "HR",
    },
    salary: 60000,
    role: "Manager",
};
//narrow union type
function displaySalary(salary) {
    if (typeof salary === "number") {
        console.log("Salary:", salary.toFixed(2));
    }
    else {
        console.log("Salary:", salary);
    }
}
// handle missing optional fields
function displayEmployee(employee) {
    console.log("Employee ID:", employee.id);
    console.log("Name:", employee.name);
    console.log("Age:", employee.age ?? "Not provided");
    console.log("Email:", employee.email ?? "Not provided");
    console.log("Department Location:", employee.department.location ?? "Not provided");
    displaySalary(employee.salary);
    console.log("Role:", employee.role);
}
//display employee details
displayEmployee(employee1);
console.log("\n");
displayEmployee(employee2);
