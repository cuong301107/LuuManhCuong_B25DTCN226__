document.addEventListener("DOMContentLoaded", function () {
  const defaultTickets = [
    {
      id: "VE-1001",
      customer: "Nguyễn Văn A",
      movie: "Dune: Part Two",
      showtime: "10:00, 15/10/2023",
      seats: ["F12", "F13"],
      total: 180000,
      status: "sapchieu",
    },
    {
      id: "VE-1002",
      customer: "Trần Thị B",
      movie: "Mai",
      showtime: "13:30, 15/10/2023",
      seats: ["G5"],
      total: 90000,
      status: "dangchieu",
    },
    {
      id: "VE-1003",
      customer: "Lê Văn C",
      movie: "Oppenheimer",
      showtime: "19:00, 16/10/2023",
      seats: ["H7", "H8"],
      total: 180000,
      status: "sapchieu",
    },
    {
      id: "VE-1004",
      customer: "Phạm Thị D",
      movie: "Barbie",
      showtime: "21:00, 16/10/2023",
      seats: ["K10"],
      total: 90000,
      status: "dangchieu",
    },
    {
      id: "VE-1005",
      customer: "Hoàng Văn E",
      movie: "Spider-Man: No Way Home",
      showtime: "17:30, 17/10/2023",
      seats: ["C3", "C4", "C5"],
      total: 270000,
      status: "ngungchieu",
    },
    {
      id: "VE-1006",
      customer: "Đỗ Thị F",
      movie: "The Batman",
      showtime: "20:00, 17/10/2023",
      seats: ["A1"],
      total: 90000,
      status: "sapchieu",
    },
    {
      id: "VE-1007",
      customer: "Ngô Văn G",
      movie: "Avatar: The Way of Water",
      showtime: "14:00, 18/10/2023",
      seats: ["E6", "E7"],
      total: 180000,
      status: "dangchieu",
    },
    {
      id: "VE-1008",
      customer: "Bùi Thị H",
      movie: "Fast & Furious 9",
      showtime: "16:30, 18/10/2023",
      seats: ["J2"],
      total: 90000,
      status: "ngungchieu",
    },
    {
      id: "VE-1009",
      customer: "Nguyễn Văn I",
      movie: "Inside Out 2",
      showtime: "09:00, 19/10/2023",
      seats: ["B8", "B9"],
      total: 180000,
      status: "sapchieu",
    },
    {
      id: "VE-1010",
      customer: "Trần Thị K",
      movie: "Elemental",
      showtime: "11:00, 19/10/2023",
      seats: ["D4"],
      total: 90000,
      status: "dangchieu",
    },
    {
      id: "VE-1011",
      customer: "Phan Văn L",
      movie: "John Wick: Chapter 4",
      showtime: "22:00, 20/10/2023",
      seats: ["M1", "M2"],
      total: 180000,
      status: "sapchieu",
    },
    {
      id: "VE-1012",
      customer: "Vũ Thị M",
      movie: "Guardians of the Galaxy Vol. 3",
      showtime: "18:00, 20/10/2023",
      seats: ["L5"],
      total: 90000,
      status: "dangchieu",
    },
    {
      id: "VE-1013",
      customer: "Nguyễn Văn N",
      movie: "The Marvels",
      showtime: "15:00, 21/10/2023",
      seats: ["G9", "G10"],
      total: 180000,
      status: "ngungchieu",
    },
  ];

  const defaultMovies = [
    {
      id: 1,
      titleVi: "Dune: Hành Tinh Cát",
      genres: "Hành động, Viễn tưởng",
      duration: 166,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg",
      description: "Câu chuyện về Paul Atreides và hành trình định mệnh.",
      ticketPrice: 95000,
      status: "dangchieu",
      releaseDate: "2024-03-01",
    },
    {
      id: 2,
      titleVi: "Kung Fu Panda 4",
      genres: "Hoạt hình, Hài",
      duration: 94,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg",
      description: "Po tiếp tục hành trình trở thành chiến binh rồng.",
      ticketPrice: 80000,
      status: "sapchieu",
      releaseDate: "2024-03-01",
    },
    {
      id: 3,
      titleVi: "Godzilla x Kong",
      genres: "Hành động",
      duration: 115,
      posterUrl:
        "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/261/2024/03/04163144/tMefBSflR6PGQLv7WvFPpKLZkyk-scaled.jpg",
      description: "Cuộc chiến quái vật.",
      ticketPrice: 85000,
      status: "ngungchieu",
      releaseDate: "2024-03-01",
    },
    {
      id: 4,
      titleVi: "Exhuma",
      genres: "Kinh dị",
      duration: 134,
      posterUrl:
        "https://i0.wp.com/tkdlifemagazine.com/wp-content/uploads/2024/03/Exhuma-Poster-WellGoUSA-2764x4096-1.jpg?resize=920%2C666&ssl=1",
      description: "Ngôi mộ bị nguyền rủa.",
      ticketPrice: 90000,
      status: "dangchieu",
      releaseDate: "2024-03-10",
    },
    {
      id: 5,
      titleVi: "Avatar: Dòng Nước",
      genres: "Phiêu lưu, Viễn tưởng",
      duration: 192,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
      description: "Jake Sully và Neytiri bảo vệ gia đình trước hiểm nguy mới.",
      ticketPrice: 100000,
      status: "sapchieu",
      releaseDate: "2024-04-01",
    },
    {
      id: 7,
      titleVi: "John Wick 4",
      genres: "Hành động, Tội phạm",
      duration: 169,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
      description: "John Wick đối mặt với kẻ thù mạnh nhất từ trước đến nay.",
      ticketPrice: 95000,
      status: "ngungchieu",
      releaseDate: "2024-02-20",
    },
    {
      id: 8,
      titleVi: "The Marvels",
      genres: "Hành động, Viễn tưởng",
      duration: 105,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/3m1Yv6yJXcJvH0o3Gk3k6yYqF8k.jpg",
      description: "Ba nữ anh hùng hợp lực chống lại mối đe dọa vũ trụ.",
      ticketPrice: 95000,
      status: "dangchieu",
      releaseDate: "2024-05-01",
    },
    {
      id: 9,
      titleVi: "Inside Out 2",
      genres: "Hoạt hình, Gia đình",
      duration: 100,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/2vFuG6bWGyQUzYS9d69E5l85tiE.jpg",
      description: "Riley bước vào tuổi thiếu niên với nhiều cảm xúc mới.",
      ticketPrice: 85000,
      status: "sapchieu",
      releaseDate: "2024-06-15",
    },
    {
      id: 10,
      titleVi: "Mission: Impossible – Dead Reckoning",
      genres: "Hành động, Gián điệp",
      duration: 163,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
      description: "Ethan Hunt đối mặt với nhiệm vụ nguy hiểm nhất.",
      ticketPrice: 95000,
      status: "ngungchieu",
      releaseDate: "2024-02-01",
    },
    {
      id: 11,
      titleVi: "Elemental",
      genres: "Hoạt hình, Lãng mạn",
      duration: 102,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/6oH378KUfCEitzJkm07r97L0RsT.jpg",
      description: "Câu chuyện tình yêu giữa lửa và nước.",
      ticketPrice: 80000,
      status: "dangchieu",
      releaseDate: "2024-07-01",
    },
    {
      id: 12,
      titleVi: "Napoleon",
      genres: "Lịch sử, Chính kịch",
      duration: 158,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/1k0Z0qZ0qZ0qZ0qZ0qZ0qZ0qZ0q.jpg",
      description: "Cuộc đời và sự nghiệp của hoàng đế Napoleon Bonaparte.",
      ticketPrice: 100000,
      status: "sapchieu",
      releaseDate: "2024-08-20",
    },
  ];

  // save
  function saveData() {
    localStorage.setItem("tickets", JSON.stringify(tickets));
    localStorage.setItem("movies", JSON.stringify(movies));
  }

  // load data
  let tickets = JSON.parse(localStorage.getItem("tickets")) || defaultTickets;
  let movies = JSON.parse(localStorage.getItem("movies")) || defaultMovies;
  // lọc
  let filteredTickets = [...tickets];
  let filteredMovies = [...movies];
  // chế độ
  let mode = "ticket";
  let currentEditId = null;

  const tbody = document.querySelector(".ticket-table tbody");
  const theadTr = document.getElementById("thead-tr");
  // const pagination = document.querySelector(".pagination");
  const searchInput = document.getElementById("searchInput");
  const form = document.getElementById("movieForm");
  const pageTitle = document.querySelector(".search-title");
  const filterStatus = document.querySelector("#filterStatus");
  const ticketStats = document.getElementById("ticketStats");
  const tabTicket = document.getElementById("tabTicket");
  const tabMovie = document.getElementById("tabMovie");

  // đổi tab
  tabTicket.onclick = () => {
    mode = "ticket";
    pageTitle.textContent = "Quản lý vé đã đặt";
    document.getElementById("btnText").textContent = "Thêm vé";

    ticketStats.style.display = "flex";
    filterStatus.style.display = "none";

    searchInput.value = "";
    currentStatus = "all";
    applyFilter();
  };
  tabMovie.onclick = () => {
    mode = "movie";
    pageTitle.textContent = "Quản lý phim";
    document.getElementById("btnText").textContent = "Thêm phim";

    ticketStats.style.display = "none";
    filterStatus.style.display = "flex";

    searchInput.value = "";
    currentStatus = "all";

    applyFilter();
  };

  // phân trang
  let currentPage = 1;
  const pageSize = 5;

  function renderPagination(totalItems) {
    const totalPages = Math.ceil(totalItems / pageSize);
    const container = document.querySelector(".pagination-btns");

    container.innerHTML = "";
    // nút trước
    const prevBtn = document.createElement("button");
    prevBtn.textContent = "Trước";
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => {
      currentPage--;
      render();
    };
    container.appendChild(prevBtn);
    // số trang
    for (let i = 1; i <= totalPages; i++) {
      const pageBtn = document.createElement("button");
      pageBtn.textContent = i;

      if (i === currentPage) {
        pageBtn.style.background = "#ff4d4f";
        pageBtn.style.color = "#fff";
      }

      pageBtn.onclick = () => {
        currentPage = i;
        render();
      };
      container.appendChild(pageBtn);
    }
    // nút sau
    const nextBtn = document.createElement("button");
    nextBtn.textContent = "Sau";
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => {
      currentPage++;
      render();
    };
    container.appendChild(nextBtn);
  }
  // hiển thị phân trang
  function updatePaginationInfo(totalItems) {
    const first = (currentPage - 1) * pageSize + 1;
    const last = Math.min(currentPage * pageSize, totalItems);

    document.querySelector(".first-in-page").textContent = totalItems
      ? first
      : 0;
    document.querySelector(".last-in-page").textContent = totalItems ? last : 0;
    document.querySelector(".total-render").textContent = totalItems;
  }

  // render
  function render() {
    tbody.innerHTML = "";

    if (mode === "ticket") {
      theadTr.innerHTML = `
      <th>Mã vé</th>
      <th>Khách hàng</th>
      <th>Phim</th>
      <th>Suất chiếu</th>
      <th>Ghế</th>
      <th>Tổng tiền</th>
      <th>Trạng thái</th>
      <th>Thao tác</th>
    `;
      renderTickets();
      renderStats();
      renderPagination(filteredTickets.length);
      updatePaginationInfo(filteredTickets.length);
    } else {
      theadTr.innerHTML = `
      <th>Ảnh</th>
      <th>Tên phim</th>
      <th>Thể loại</th>
      <th>Thời lượng</th>
      <th>Ngày khởi chiếu</th>
      <th>Trạng thái</th>
      <th>Thao tác</th>
    `;
      renderMovies();
      renderPagination(filteredMovies.length);
      updatePaginationInfo(filteredMovies.length);
    }
  }
  // format data
  function formatStatus(status) {
    switch (status) {
      case "paid":
        return "Đã thanh toán";
      case "pending":
        return "Chờ xử lý";
      case "cancelled":
        return "Đã hủy";
      case "dangchieu":
        return "Đang chiếu";
      case "sapchieu":
        return "Sắp chiếu";
      case "ngungchieu":
        return "Ngừng chiếu";
      default:
        return "Đang chiếu";
    }
  }

  // xử lý tr
  function renderTickets() {
    const start = (currentPage - 1) * pageSize;
    const data = filteredTickets.slice(start, start + pageSize);

    data.forEach((t) => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${t.id}</td>
        <td>${t.customer}</td>
        <td>${t.movie}</td>
        <td>${t.showtime}</td>
        <td>${t.seats.join(", ")}</td>
        <td>${t.total.toLocaleString()}đ</td>
        <td><span class="status ${t.status}">${formatStatus(t.status)}</span></td>
        <td>
          <button onclick="editTicket('${t.id}')">Sửa</button>
          <button onclick="deleteTicket('${t.id}')">Xóa</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }
  function renderMovies() {
    const start = (currentPage - 1) * pageSize;
    const data = filteredMovies.slice(start, start + pageSize);

    data.forEach((m) => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
      <td><img src="${m.posterUrl}" width="60" alt="poster phim"></td>      
      <td>${m.titleVi}</td>
      <td>${m.genres}</td>
      <td>${m.duration} phút</td>
      <td>${m.releaseDate || "Chưa có"}</td>
      <td><span class="status ${m.status || "dangchieu"}">
  ${formatStatus(m.status)}
</span></td>
      <td>
        <button onclick="editMovie(${m.id})">Sửa</button>
        <button onclick="deleteMovie(${m.id})">Xóa</button>
      </td>
    `;
      tbody.appendChild(tr);
    });
  }

  //xóa
  window.deleteTicket = function (id) {
    tickets = tickets.filter((t) => t.id !== id);
    filteredTickets = [...tickets];
    saveData();
    render();
  };
  window.deleteMovie = function (id) {
    movies = movies.filter((m) => m.id !== id);
    filteredMovies = [...movies];
    saveData();
    render();
  };

  // sửa
  window.editTicket = function (id) {
    const t = tickets.find((x) => x.id === id);
    document.getElementById("title").value = t.customer;
    currentEditId = id;
    openModal();
  };
  window.editMovie = function (id) {
    const m = movies.find((x) => x.id === id);
    document.getElementById("title").value = m.titleVi;
    document.getElementById("genre").value = m.genres;
    currentEditId = id;
    openModal();
  };

  // ----------------------------------------------------
  // thêm
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (mode === "ticket") {
      const customer = document.getElementById("title").value;

      if (currentEditId) {
        const i = tickets.findIndex((t) => t.id === currentEditId);
        tickets[i].customer = customer;
      } else {
        tickets.unshift({
          id: "VE-" + Date.now(),
          customer,
          movie: "Chưa chọn",
          showtime: "12:00",
          seats: ["A1"],
          total: 90000,
          status: "pending",
        });
      }
      filteredTickets = [...tickets];
    } else {
      const title = document.getElementById("title").value;
      const genre = document.getElementById("genre").value;

      if (currentEditId) {
        const i = movies.findIndex((m) => m.id === currentEditId);
        movies[i].titleVi = title;
        movies[i].genres = genre;
      } else {
        movies.unshift({
          id: Date.now(),
          titleVi: title,
          genres: genre,
          duration: 120,
          ticketPrice: 90000,
        });
      }
      filteredMovies = [...movies];
    }

    saveData();
    render();
    closeModal();
    form.reset();
    currentEditId = null;
  });

  // đổi tên form
  window.openModal = function () {
    document.getElementById("movieModal").style.display = "flex";
    const modalTitle = document.getElementById("modalTitle");
    if (mode === "ticket") {
      modalTitle.textContent = "Thêm / sửa vé";
    } else {
      modalTitle.textContent = "Thêm / sửa phim";
    }
  };

  window.closeModal = function () {
    document.getElementById("movieModal").style.display = "none";
  };
  //----------------------------------------
  // logout
  const adminEmail = document.getElementById("adminEmail");
  const logoutBtn = document.getElementById("logoutBtn");
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // chưa có thằng user đưa về login
  if (!currentUser) {
    Swal.fire({
      title: "Bạn cần đăng nhập!",
      text: "Vui lòng đăng nhập để tiếp tục",
      icon: "warning",
    });
    window.location.href = "../pages/login.html";
  } else {
    adminEmail.textContent = currentUser.email;
  }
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
          title: "Đã đăng xuất!",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        }).then(() => {
          window.location.href = "../pages/login.html";
        });
      }
    });
  });

  // thống kê vé
  function renderStats() {
    if (mode !== "ticket") return;

    const totalTickets = tickets.length;
    const revenue = tickets.reduce((sum, t) => sum + t.total, 0) / 1000000;
    const pending = tickets.filter((t) => t.status === "ngungchieu").length;

    const cards = document.querySelectorAll(".card");

    cards[0].querySelector("p").textContent = totalTickets + " vé";
    cards[1].querySelector("p").textContent = revenue.toLocaleString() + " trđ";
    cards[2].innerHTML = `
    <h3>Chờ xác nhận</h3>
    <p style="color: red;">${pending} vé</p>
  `;
  }

  //lọc, search
  searchInput.addEventListener("input", applyFilter);
  let currentStatus = "all";
  document.querySelectorAll("#filterStatus button").forEach((btn) => {
    btn.onclick = () => {
      currentStatus = btn.dataset.status;
      if (mode === "movie") {
        applyFilter();
      }
    };
  });
  function applyFilter() {
    const key = searchInput.value.toLowerCase();

    if (mode === "ticket") {
      // only search
      filteredTickets = tickets.filter(
        (t) =>
          t.id.toLowerCase().includes(key) ||
          t.customer.toLowerCase().includes(key),
      );
    } else {
      //  search + filter
      filteredMovies = movies.filter((m) => {
        const matchName = m.titleVi.toLowerCase().includes(key);
        const matchStatus =
          currentStatus === "all" ? true : m.status === currentStatus;

        return matchName && matchStatus;
      });
    }

    currentPage = 1;
    render();
  }

  applyFilter();
  tabMovie.click();
});
