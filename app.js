const employees = [
    { id: 1, name: "Rahul", role: "Developer", salary: 50000 },
    { id: 2, name: "Priya", role: "Tester", salary: 45000 },
    { id: 3, name: "Amit", role: "Manager", salary: 70000 }
];

const displayEmployees=(empArr)=>{
    empArr.map((emp)=>console.log(`ID: ${emp.id} | Name: ${emp.name} | Role: ${emp.role}`))
}

const getEmployeeById = (empArr, id) => 
    empArr.find((emp) => emp.id === id);

//Display all employees:
console.log(displayEmployees(employees), "Hii");

//Get employee by id:
console.log(getEmployeeById(employees, 9) ?? "Employee not found");

