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

const getDevelopers=(empArr)=>empArr.filter((emp)=>emp.role==="Developer");


const calculateAverageSalary=(empArr)=>{
    if (empArr.length===0) return 0;
    const sum= empArr.reduce((acc, currVal)=>acc + currVal.salary, 0);
    return sum/empArr.length;
};

const addEmployee=(empArr, newEmp)=>{
    const isPresent=empArr.find((emp)=>emp.id===newEmp.id);
    if(!isPresent){
        employees.push(newEmp)
        return employees;
    }
    else return `Duplicate record. Employee with id ${newEmp.id} already exists`;
}

const deleteEmployeeById=(employees, empId)=>{
    const found=employees.findIndex((emp)=>emp.id===empId);
    if(found===-1){
        return `No employee present with id ${empId}`
    }
    else{
        employees.splice(found, 1);
        return employees;
    }
}


//Display all employees:
displayEmployees(employees);

//Get employee by id:
console.log(getEmployeeById(employees, 1) ?? "Employee not found");

//Get Developers:
console.log(getDevelopers(employees));

//Calculate Average:
console.log(calculateAverageSalary(employees));
console.log(calculateAverageSalary([]));

//add new emp
console.log(addEmployee(employees,{
    id: 4,
    name: "Sneha",
    role: "Developer",
    salary: 60000
}))

console.log(addEmployee(employees, {
    id: 1,
    name: "Duplicate",
    role: "Tester",
    salary: 40000
}))


//delete employee with id
console.log(deleteEmployeeById(employees, 3));
console.log(deleteEmployeeById(employees, 10))


