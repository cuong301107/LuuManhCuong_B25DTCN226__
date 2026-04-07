document.addEventListener("DOMContentLoaded", function () {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // cần login để đăng nhập
  const protectedPages = ["index.html"]; // trang cần thêm

  const path = window.location.pathname.split("/").pop();

  if (protectedPages.includes(path) && !currentUser) {
    Swal.fire({
      title: "Bạn cần đăng nhập!",
      text: "Vui lòng đăng nhập để tiếp tục",
      icon: "warning",
    });

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1200);
  }

  // chặn admin
  if (path === "admin.html") {
    if (!currentUser || currentUser.role !== "admin") {
      Swal.fire({
        title: "Bạn không có quyền truy cập!",
        icon: "error",
      });

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1200);
    }
  }
});
