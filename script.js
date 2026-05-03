window.addEventListener("DOMContentLoaded", () => {
  const salary = document.querySelector("#salary");
  const output = document.querySelector(".salary-output");

  salary.addEventListener("input", function () {
    output.textContent = salary.value;
  });
});

const save = () => {
  try {
    let employeePayrollData = createEmployeePayroll();
    createAndUpdateStorage(employeePayrollData);
    alert("Employee Payroll Data Saved to Local Storage");
  } catch (e) {
    return;
  }
};

const createEmployeePayroll = () => {
  let employeePayrollData = new EmployeePayrollData();

  try {
    employeePayrollData.name = getInputValueById("#name");
  } catch (e) {
    setTextValue(".text-error", e);
    throw e;
  }

  employeePayrollData.salary = getInputValueById("#salary");

  let startDate = new Date(getInputValueById("#startDate"));
  let today = new Date();

  if (startDate > today) {
    setTextValue(".date-error", "Start date cannot be a future date");
    throw "Invalid Date";
  }

  employeePayrollData.startDate = startDate;
  return employeePayrollData;
};

function createAndUpdateStorage(employeePayrollData) {
  let employeePayrollList = JSON.parse(localStorage.getItem("EmployeePayrollList"));

  if (employeePayrollList !== undefined && employeePayrollList !== null) {
    employeePayrollList.push(employeePayrollData);
  } else {
    employeePayrollList = [employeePayrollData];
  }

  alert(employeePayrollList.toString());
  localStorage.setItem("EmployeePayrollList", JSON.stringify(employeePayrollList));
}

const getInputValueById = (id) => document.querySelector(id).value;

const setTextValue = (id, value) => {
  document.querySelector(id).textContent = value;
};

function resetForm() {
  setTextValue(".text-error", "");
  setTextValue(".date-error", "");
}