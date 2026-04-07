const movie = [
  {
    id: 1,
    titleVi: "Dune: Hành Tinh Cát",
    genres: "Hành động, Viễn tưởng",
    duration: 166,
    status: 1,
    posterUrl:
      "https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg",
    description: "Câu chuyện về Paul Atreides và hành trình định mệnh.",
    ticketPrice: 95000,
  },
  {
    id: 2,
    titleVi: "Kung Fu Panda 4",
    genres: "Hoạt hình, Hài",
    duration: 94,
    status: 1,
    posterUrl:
      "https://image.tmdb.org/t/p/w500/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg",
    description: "Po tiếp tục hành trình trở thành chiến binh rồng.",
    ticketPrice: 80000,
  },
  {
    id: 3,
    titleVi: "Godzilla x Kong",
    genres: "Hành động",
    duration: 115,
    status: 2,
    posterUrl:
      "https://image.tmdb.org/t/p/w500/4tlkXk2g6Yj1N1t3J8lZgY6QF8k.jpg",
    description: "Cuộc chiến quái vật.",
    ticketPrice: 85000,
  },
  {
    id: 4,
    titleVi: "Exhuma",
    genres: "Kinh dị",
    duration: 134,
    status: 1,
    posterUrl:
      "https://i0.wp.com/tkdlifemagazine.com/wp-content/uploads/2024/03/Exhuma-Poster-WellGoUSA-2764x4096-1.jpg?resize=920%2C666&ssl=1",
    description: "Ngôi mộ bị nguyền rủa.",
    ticketPrice: 90000,
  },
  {
    id: 5,
    titleVi: "Avatar: Dòng Nước",
    genres: "Phiêu lưu, Viễn tưởng",
    duration: 192,
    status: 1,
    posterUrl:
      "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    description: "Jake Sully và Neytiri bảo vệ gia đình trước hiểm nguy mới.",
    ticketPrice: 100000,
  },
  {
    id: 7,
    titleVi: "John Wick 4",
    genres: "Hành động, Tội phạm",
    duration: 169,
    status: 2,
    posterUrl: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    description: "John Wick đối mặt với kẻ thù mạnh nhất từ trước đến nay.",
    ticketPrice: 95000,
  },
];

// renner banner
function renderHotMovie() {
  let hotMovies = movie.filter((m) => m.status === 1);
  let hot = hotMovies[Math.floor(Math.random() * hotMovies.length)];

  const poster = document.querySelector("#banner");
  const title = document.querySelector("#banner h1");
  const desc = document.querySelector("#banner p");

  if (title && desc) {
    title.innerText = hot.titleVi;
    desc.innerText = hot.description;
    poster.style.backgroundImage = `url(${hot.posterUrl})`;
    // thêm css
    poster.style.backgroundSize = "cover";
    poster.style.backgroundPosition = "center";
  }
}

// movie list
function renderMovies() {
  let container = document.getElementById("movieList");
  if (!container) return;

  let showing = movie.filter((m) => m.status === 1);

  let html = showing
    .map(
      (m) => `
      <div class="card">
        <img src="${m.posterUrl}" alt="${m.titleVi}">
        <h3>${m.titleVi}</h3>
        <p>${m.genres} | ${m.duration} phút</p>
        <span>${m.ticketPrice.toLocaleString()}đ</span>
        <button onclick="buyTicket(${m.id})">Mua Vé</button>
      </div>
    `,
    )
    .join("");

  container.innerHTML = html;
}

//buy ticket
function buyTicket(id) {
  let selected = movie.find((m) => m.id === id);
  localStorage.setItem("selectedMovie", JSON.stringify(selected));
  Swal.fire({
    title:
      "Đã chọn phim: " +
      selected.titleVi +
      " với giá vé: " +
      selected.ticketPrice +
      "vnđ",
    icon: "success",
    draggable: true,
  });
  // alert("Đã chọn phim: " + selected.titleVi);
}

function renderAuth() {
  const authArea = document.getElementById("authArea");
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!authArea) return;
  // Nếu đã đăng nhập
  if (currentUser) {
    authArea.innerHTML = `
      <span>Xin chào, <strong>${currentUser.fullName || "User"}</strong></span>
      <button id="logoutBtn">Đăng xuất</button>
    `;
    // Bắt sự kiện logout
    document.getElementById("logoutBtn").addEventListener("click", function () {
      Swal.fire({
        title: "Bạn chắc chắn muốn đăng xuất?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Có",
        cancelButtonText: "Hủy",
      }).then((result) => {
        if (result.isConfirmed) {
          //  Xóa user
          localStorage.removeItem("currentUser");
          Swal.fire({
            title: "Đăng xuất thành công!",
            icon: "success",
          });
          //  chuyển về login
          setTimeout(() => {
            window.location.href = "login.html";
          }, 1200);
        }
      });
    });
  } else {
    // Nếu chưa login
    authArea.innerHTML = `
      <a href="login.html"><strong>Đăng nhập</strong></a>
      / <a href="register.html"><strong>Đăng ký</strong></a>
    `;
  }
}

// khởi chạy !
function init() {
  renderHotMovie();
  renderMovies();
  renderAuth();
}

document.addEventListener("DOMContentLoaded", init);
