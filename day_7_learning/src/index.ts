// department interface
interface Department {
    id: number;
    name: string;
    location?: string;
}

// employee interface
interface Employee {
    id: number;
    name: string;
    age?: number;
    department: Department;
    email?: string;
    salary: number | string;
    role: "Developer" | "Manager" | "HR";

}
//Employee object
const employee1: Employee ={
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
const employee2: Employee ={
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
function displaySalary(salary: number | string): void {
    if(typeof salary === "number") {
        console.log("Salary:", salary.toFixed(2));
    }
    else{
        console.log("Salary:", salary);

    }
}

// handle missing optional fields
function displayEmployee(employee: Employee): void {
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
