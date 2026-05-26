// input-larga murojaat qilish
const firstName = document.querySelector("#firstName");
const lastName = document.querySelector("#lastName");
const birthDate = document.querySelector("#birthDate");
const age = document.querySelector("#age");
const job = document.querySelector("#job");
const imageUpload = document.querySelector("#imageUpload");
const phone = document.querySelector("#phone");
const description = document.querySelector("#description");
const previewImage = document.querySelector("#previewImage");
const uploadContent = document.querySelector("#uploadContent");
const submitBtn = document.querySelector("#submitBtn");
const employeesBox = document.querySelector("#employees");
const modal = document.querySelector("#modal");

// local storage qoshilgan ishchilar malumotini object shaklida olish
let employees = JSON.parse(localStorage.getItem("employees")) || [];

// Boshlangich holatda indexni null qilish
let editIndex = null;

// Boshlangich holatda yuklangan rasm manzilini bosh string qilish
let uploadedImage = "";

// Auto holatda yoshni aniqlash
birthDate.addEventListener("change", () => {
  const birth = new Date(birthDate.value);
  const today = new Date();

  let userAge = today.getFullYear() - birth.getFullYear();

  const month = today.getMonth() - birth.getMonth();

  if (month < 0 || (month === 0 && today.getDate() < birth.getDate())) {
    userAge--;
  }

  age.value = userAge;
});

// Faqat telefon raqam
phone.addEventListener("input", () => {
  phone.value = phone.value.replace(/\D/g, "").slice(0, 9);
});

// Rasm yuklash
imageUpload.addEventListener("change", (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = function () {
    uploadedImage = reader.result;

    previewImage.style.display = "block";

    previewImage.src = uploadedImage;

    uploadContent.style.display = "none";
  };

  reader.readAsDataURL(file);
});

// Render
function renderEmployees() {
  employeesBox.innerHTML = "";

  employees.forEach((employee, index) => {
    employeesBox.innerHTML += `
        <div class="employee-card">
          <img src="${employee.image}" alt="${employee.firstName}" />

          <div class="card-body">
            <h2>${employee.firstName} ${employee.lastName}</h2>
            <p class="job">${employee.job}</p>
            <p>+998 ${employee.phone}</p>
            <br />
            <div class="card-buttons">
              <button class="delete-btn" onclick="deleteEmployee(${index})">Delete</button>
              <button class="edit-btn" onclick="editEmployee(${index})">Edit</button>
              <button class="info-btn" onclick="showInfo(${index})">More</button>
            </div>
          </div>
        </div>
    `;
  });

  localStorage.setItem("employees", JSON.stringify(employees));
}

// Malumot qoshish yoki tahrirlash
submitBtn.addEventListener("click", () => {
  const employeeData = {
    firstName: firstName.value,
    lastName: lastName.value,
    birthDate: birthDate.value,
    age: age.value,
    job: job.value,
    phone: phone.value,
    description: description.value,
    image: uploadedImage,
  };

  if (!employeeData.firstName || !employeeData.lastName || !employeeData.job) {
    alert("Maydonlarni to'ldiring!");

    return;
  }

  if (!employeeData.image) {
    alert("Rasm yuklang!");

    return;
  }

  if (phone.value.length < 9) {
    alert("Telefon raqamni to'liq kiriting!");

    return;
  }

  if (editIndex === null) {
    employees.push(employeeData);
  } else {
    employees[editIndex] = employeeData;

    editIndex = null;

    submitBtn.innerText = "Add Employee";
  }

  clearInputs();
  renderEmployees();
});

// Ochirish tugmasi
function deleteEmployee(index) {
  employees.splice(index, 1);

  renderEmployees();
}

// Edit tugmasi
function editEmployee(index) {
  const employee = employees[index];

  firstName.value = employee.firstName;
  lastName.value = employee.lastName;
  birthDate.value = employee.birthDate;
  age.value = employee.age;
  job.value = employee.job;
  phone.value = employee.phone;
  description.value = employee.description;

  uploadedImage = employee.image;

  previewImage.style.display = "block";
  previewImage.src = employee.image;

  uploadContent.style.display = "none";

  editIndex = index;

  submitBtn.innerText = "Update Employee";
}

// more tugmasi (modal => info)
function showInfo(index) {
  const employee = employees[index];

  document.getElementById("modalImage").src = employee.image;

  document.getElementById("modalName").innerText =
    employee.firstName + " " + employee.lastName;

  document.getElementById("modalJob").innerText = employee.job;
  document.getElementById("modalAge").innerText = employee.age;
  document.getElementById("modalBirth").innerText = employee.birthDate;
  document.getElementById("modalPhone").innerText = employee.phone;
  document.getElementById("modalDesc").innerText = employee.description;

  modal.style.display = "flex";
}

// Modal yopish
document.getElementById("closeModal").addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

function clearInputs() {
  firstName.value = "";
  lastName.value = "";
  birthDate.value = "";
  age.value = "";
  job.value = "";
  phone.value = "";
  description.value = "";

  imageUpload.value = "";

  uploadedImage = "";

  previewImage.src = "";
  previewImage.style.display = "none";

  uploadContent.style.display = "flex";
}

const themeBtn = document.getElementById("themeBtn");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("light");
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }
});

renderEmployees();
