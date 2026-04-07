let users = [
  {
    id: 1,
    fullName: "Admin Chính",
    email: "LQTuan@rikkei.edu.vn",
    password: "Admin123456",
    role: "admin", // "admin" hoặc "user" (Với Project này hiện tại chi cần admin)
    createdAt: "2026-03-03T12:26:21.617Z", // Ngày tạo tài khoản (string don giản)
    isActive: true, // Trạng thái hoạt động (true/false)
  },
  {
    id: 2,
    fullName: "Lưu Mạnh Cường",
    email: "cuonglm@admin.com",
    password: "Matkhau123",
    role: "user",
    createdAt: "2026-03-01T12:26:21.617Z",
    isActive: true,
  },
  {
    id: 3,
    fullName: "Trần Thị B",
    email: "tranthib@example.com",
    password: "12345678",
    role: "user",
    createdAt: "2026-03-03T12:26:21.617Z",
    isActive: false,
  },
  {
    id: 4,
    fullName: "Nguyễn Minh Quân",
    email: "nguyenminhquan@example.com",
    password: "Quan2026",
    role: "user",
    createdAt: "2026-03-15T09:00:00.000Z",
    isActive: true,
  },
  {
    id: 5,
    fullName: "Trần Hồng Nhung",
    email: "tranhongnhung@example.com",
    password: "Nhung123",
    role: "user",
    createdAt: "2026-03-16T10:30:00.000Z",
    isActive: false,
  },
  {
    id: 6,
    fullName: "Phạm Đức Anh",
    email: "phamducanh@example.com",
    password: "AnhPass",
    role: "admin",
    createdAt: "2026-03-17T08:45:00.000Z",
    isActive: true,
  },
];
const form = document.querySelector("form");

const fullNameInput = form.querySelectorAll("input")[0];
const emailInput = form.querySelectorAll("input")[1];
const passwordInput = form.querySelectorAll("input")[2];
const confirmPasswordInput = form.querySelectorAll("input")[3];
const checkbox = form.querySelectorAll("input")[4];

console.log(checkbox.checked);

// span lỗi
function createError(input) {
  const span = document.createElement("span");
  input.after(span);
  return span;
}

const fullNameErr = createError(fullNameInput);
const emailErr = createError(emailInput);
const passErr = createError(passwordInput);
const confirmErr = createError(confirmPasswordInput);
const checkErr = createError(checkbox);

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
// password (ít nhất 8 ký tự, có chữ và số)
function isValidPassword(password) {
  return /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password);
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // reset lỗi
  fullNameErr.innerText = "";
  emailErr.innerText = "";
  passErr.innerText = "";
  confirmErr.innerText = "";
  checkErr.innerText = "";

  let isValid = true;

  const fullName = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const confirmPassword = confirmPasswordInput.value.trim();

  // validete
  if (!fullName) {
    fullNameErr.innerText = "Không được để trống tên";
    isValid = false;
  }
  if (!email) {
    emailErr.innerText = "Không được để trống email";
    isValid = false;
  } else if (!isValidEmail(email)) {
    emailErr.innerText = "Email không đúng định dạng";
    isValid = false;
  }
  if (!password) {
    passErr.innerText = "Không được để trống mật khẩu";
    isValid = false;
  } else if (!isValidPassword(password)) {
    passErr.innerText = "Mật khẩu ≥ 8 ký tự, gồm chữ và số";
    isValid = false;
  }
  if (!confirmPassword) {
    confirmErr.innerText = "Vui lòng xác nhận mật khẩu";
    isValid = false;
  } else if (password !== confirmPassword) {
    confirmErr.innerText = "Mật khẩu không khớp";
    isValid = false;
  }
  if (!checkbox.checked) {
    checkErr.innerText = "Bạn phải đồng ý điều khoản";
    isValid = false;
  }
  if (!isValid) {
    return;
  }

  // -- email trùng lặp
  let userList = JSON.parse(localStorage.getItem("users")) || users;

  const isExist = userList.some((user) => user.email === email);
  if (isExist) {
    emailErr.innerText = "Email đã tồn tại!!";
    return;
  }
  //push
  const newUser = {
    id: userList.length + 1,
    fullName,
    email,
    password,
    role: "user",
    createdAt: new Date().toISOString(),
    isActive: true,
  };
  userList.push(newUser);
  localStorage.setItem("users", JSON.stringify(userList));

  Swal.fire({
    title: "Đăng kí tài khoản thành công!.",
    width: 600,
    padding: "3em",
    color: "#716add",
    background: "#fff url(/images/trees.png)",
    backdrop: `
    rgba(0,0,123,0.4)
    url("/images/nyan-cat.gif")
    left top
    no-repeat
  `,
  });

  form.reset();
  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
});
