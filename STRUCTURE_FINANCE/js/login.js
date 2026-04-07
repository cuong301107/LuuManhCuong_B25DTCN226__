document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("#form");
  const emailInput = document.querySelector("#input-email");
  const passwordInput = document.querySelector("#input-password");
  const loginBtn = document.querySelector("#login-btn");
  const emailError = document.querySelector("#email-error");
  const passwordError = document.querySelector("#password-error");
  // const logOut = document.querySelector("#logOut");

  // check login
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // if (currentUser) {
  //   loginBtn.style.display = "none";
  //   logOut.style.display = "inline";
  // } else {
  //   loginBtn.style.display = "inline";
  //   logOut.style.display = "none";
  // }

  // regex email, password
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  function isValidPassword(password) {
    return /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password);
  }

  //login
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailError.textContent = "";
    passwordError.textContent = "";

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    let hasError = false;

    // Validate
    if (!email) {
      emailError.textContent = "Email không được để trống";
      hasError = true;
    } else if (!isValidEmail(email)) {
      emailError.textContent = "Email không đúng định dạng";
      hasError = true;
    }
    if (!password) {
      passwordError.textContent = "Mật khẩu không được để trống";
      hasError = true;
    } else if (!isValidPassword(password)) {
      passwordError.textContent = "Mật khẩu ≥ 8 ký tự, gồm chữ và số";
      hasError = true;
    }

    if (hasError) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const existing = users.find((u) => u.email === email);

    if (existing && existing.password === password) {
      //  Lưu user đăng nhập
      localStorage.setItem("currentUser", JSON.stringify(existing));

      Swal.fire({
        title: `Xin chào ${existing.fullName || "Người dùng"}!`,
        text: "Đăng nhập thành công",
        icon: "success",
      });

      form.reset();

      setTimeout(() => {
        if (existing.role === "admin") {
          window.location.href = "admin.html";
        } else {
          window.location.href = "index.html";
        }
      }, 1500);
    } else {
      Swal.fire({
        title: "Tài khoản hoặc mật khẩu không tồn tại!",
        icon: "error",
      });
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    const adminName = document.getElementById("adminName");
    const logoutBtn = document.getElementById("logoutBtn");
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    // chưa login thì đá
    if (!currentUser) {
      window.location.href = "login.html";
      return;
    }
    adminName.textContent = currentUser.fullName || currentUser.email;

    // logout
    logoutBtn.addEventListener("click", function () {
      Swal.fire({
        title: "Bạn chắc chắn muốn đăng xuất?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Đăng xuất",
        cancelButtonText: "Hủy",
      }).then((result) => {
        if (result.isConfirmed) {
          localStorage.removeItem("currentUser");

          Swal.fire({
            title: "Đăng xuất thành công!",
            icon: "success",
            timer: 1500,
            showConfirmButton: false,
          }).then(() => {
            window.location.href = "login.html";
          });
        }
      });
    });
  });
});
