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

  const startDate = document.querySelector("#startDate");
  const dateError = document.querySelector(".date-error");

  startDate.addEventListener("change", function () {
    let selectedDate = new Date(startDate.value);
    let today = new Date();

    if (selectedDate > today) {
      dateError.textContent = "Start date cannot be a future date";
    } else {
      dateError.textContent = "";
    }
  });
});

function save() {
  alert("UC2 event listeners working");
}

function resetForm() {
  document.querySelector(".text-error").textContent = "";
  document.querySelector(".date-error").textContent = "";
}