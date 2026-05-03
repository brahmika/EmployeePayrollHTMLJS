window.addEventListener("DOMContentLoaded", () => {
  const name = document.querySelector("#name");
  const textError = document.querySelector(".text-error");

  name.addEventListener("input", function () {
    if (name.value.length === 0) {
      textError.textContent = "";
      return;
    }

    try {
      new EmployeePayrollData().name = name.value;
      textError.textContent = "";
    } catch (e) {
      textError.textContent = e;
    }
  });

  const salary = document.querySelector("#salary");
  const output = document.querySelector(".salary-output");

  salary.addEventListener("input", function () {
    output.textContent = salary.value;
  });
});

const save = () => {
  try {
    let employeePayrollData = createEmployeePayroll();
    console.log(employeePayrollData.toString());
    alert("Employee Payroll Object Created");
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

const getInputValueById = (id) => {
  return document.querySelector(id).value;
};

const setTextValue = (id, value) => {
  document.querySelector(id).textContent = value;
};

function resetForm() {
  setTextValue(".text-error", "");
  setTextValue(".date-error", "");
}