

// 📁 admin-panel.js

// const BASE_URL = "http://localhost:3000"; // שנה לפי הצורך
// const token = localStorage.getItem("token");
// const role = localStorage.getItem("role");

// if (role !== "admin") {
//   alert("אין לך הרשאת מנהל");
//   window.location.href = "login.html";
// }

// // DOM
// const tbody = document.getElementById("userTableBody");
// const searchInput = document.getElementById("searchInput");
// const btnSearch = document.getElementById("btnSearch");
// const btnClear = document.getElementById("btnClear");
// const btnLogout = document.getElementById("btnLogout");
// const adminNameBadge = document.getElementById("adminNameBadge");
// const adminMessage = document.getElementById("adminMessage");

// adminNameBadge.textContent = localStorage.getItem("username") || "";

// // פונקציית fetch מאובטחת
// async function fetchWithAuth(url, options = {}) {
//   options.headers = options.headers || {};
//   options.headers["Authorization"] = `Bearer ${token}`;
//   options.headers["Content-Type"] = "application/json";

//   const res = await fetch(url, options);
//   if (!res.ok) {
//     const data = await res.json().catch(() => ({}));
//     throw new Error(data.message || `HTTP ${res.status}`);
//   }
//   return res.json();
// }

// // טעינת משתמשים
// async function loadUsers(query = "") {
//   try {
//     adminMessage.textContent = "";
//     const endpoint = query
//       ? `${BASE_URL}/user/admin/search?q=${encodeURIComponent(query)}`
//       : `${BASE_URL}/user/admin/users`;

//     const users = await fetchWithAuth(endpoint);
//     renderUsers(users);
//   } catch (err) {
//     adminMessage.textContent = "שגיאה בטעינת המשתמשים: " + err.message;
//   }
// }

// // הצגת המשתמשים בטבלה
// function renderUsers(users) {
//   tbody.innerHTML = "";

//   if (!users || users.length === 0) {
//     tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;">אין משתמשים</td></tr>`;
//     return;
//   }

//   users.forEach((user) => {
//     const tr = document.createElement("tr");
//     tr.innerHTML = `
//       <td>${user.username || ""}</td>
//       <td>${user.email || ""}</td>
//       <td>
//         <select class="roleSelect" data-id="${user._id}">
//           <option value="user" ${user.role === "user" ? "selected" : ""}>User</option>
//           <option value="admin" ${user.role === "admin" ? "selected" : ""}>Admin</option>
//         </select>
//       </td>
//       <td>
//         <button class="btn btn-danger deleteUser" data-id="${user._id}">מחק</button>
//       </td>
//     `;
//     tbody.appendChild(tr);
//   });

//   document.querySelectorAll(".deleteUser").forEach((btn) =>
//     btn.addEventListener("click", onDeleteUser)
//   );
//   document.querySelectorAll(".roleSelect").forEach((sel) =>
//     sel.addEventListener("change", onChangeRole)
//   );
// }

// // שינוי role
// async function onChangeRole(e) {
//   const id = e.target.dataset.id;
//   const newRole = e.target.value;
//   try {
//     await fetchWithAuth(`${BASE_URL}/user/admin/role/${id}`, {
//       method: "PUT",
//       body: JSON.stringify({ role: newRole }),
//     });
//     adminMessage.textContent = "התפקיד עודכן בהצלחה!";
//     setTimeout(() => (adminMessage.textContent = ""), 2000);
//   } catch (err) {
//     adminMessage.textContent = "שגיאה בעדכון: " + err.message;
//   }
// }

// // מחיקת משתמש
// async function onDeleteUser(e) {
//   const id = e.target.dataset.id;
//   if (!confirm("למחוק משתמש זה?")) return;

//   try {
//     await fetchWithAuth(`${BASE_URL}/user/admin/delete/${id}`, {
//       method: "DELETE",
//     });
//     loadUsers(searchInput.value.trim());
//   } catch (err) {
//     adminMessage.textContent = "שגיאה במחיקה: " + err.message;
//   }
// }

// // אירועים
// btnSearch.addEventListener("click", () => loadUsers(searchInput.value.trim()));
// btnClear.addEventListener("click", () => {
//   searchInput.value = "";
//   loadUsers();
// });

// btnLogout.addEventListener("click", () => {
//   localStorage.clear();
//   window.location.href = "login.html";
// });

// // טעינה ראשונית
// loadUsers();
// 📁 admin-panel.js
const BASE_URL = "http://localhost:3000";
const token = localStorage.getItem("token");
const role = localStorage.getItem("role");

if (role !== "admin") {
  alert("אין לך הרשאת מנהל");
  window.location.href = "login.html";
}

// ====== אלמנטים כלליים ======
const adminNameBadge = document.getElementById("adminNameBadge");
const btnLogout = document.getElementById("btnLogout");
adminNameBadge.textContent = localStorage.getItem("username") || "";

// פונקציית fetch עם טוקן
async function fetchWithAuth(url, options = {}) {
  options.headers = options.headers || {};
  options.headers["Authorization"] = `Bearer ${token}`;
  options.headers["Content-Type"] = "application/json";
  const res = await fetch(url, options);
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || `שגיאת שרת (${res.status})`);
  }
  return res.json();
}

// ====================================================
// 🧍 ניהול משתמשים
// ====================================================
const tbody = document.getElementById("userTableBody");
const searchInput = document.getElementById("searchInput");
const btnSearch = document.getElementById("btnSearch");
const btnClear = document.getElementById("btnClear");
const adminMessage = document.getElementById("adminMessage");

async function loadUsers(query = "") {
  try {
    adminMessage.textContent = "";
    const endpoint = query
      ? `${BASE_URL}/user/admin/search?q=${encodeURIComponent(query)}`
      : `${BASE_URL}/user/admin/users`;
    const users = await fetchWithAuth(endpoint);
    renderUsers(users);
  } catch (err) {
    adminMessage.textContent = "שגיאה בטעינת המשתמשים: " + err.message;
  }
}

function renderUsers(users) {
  tbody.innerHTML = "";
  if (!users || users.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;">אין משתמשים</td></tr>`;
    return;
  }
  users.forEach((user) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${user.username || ""}</td>
      <td>${user.email || ""}</td>
      <td>
        <select class="roleSelect" data-id="${user._id}">
          <option value="user" ${user.role === "user" ? "selected" : ""}>User</option>
          <option value="admin" ${user.role === "admin" ? "selected" : ""}>Admin</option>
        </select>
      </td>
      <td>
        <button class="btn btn-danger deleteUser" data-id="${user._id}">מחק</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.querySelectorAll(".deleteUser").forEach((btn) =>
    btn.addEventListener("click", onDeleteUser)
  );
  document.querySelectorAll(".roleSelect").forEach((sel) =>
    sel.addEventListener("change", onChangeRole)
  );
}

async function onChangeRole(e) {
  const id = e.target.dataset.id;
  const newRole = e.target.value;
  try {
    await fetchWithAuth(`${BASE_URL}/user/admin/role/${id}`, {
      method: "PUT",
      body: JSON.stringify({ role: newRole }),
    });
    adminMessage.textContent = "התפקיד עודכן בהצלחה!";
    setTimeout(() => (adminMessage.textContent = ""), 2000);
  } catch (err) {
    adminMessage.textContent = "שגיאה בעדכון: " + err.message;
  }
}

async function onDeleteUser(e) {
  const id = e.target.dataset.id;
  if (!confirm("למחוק משתמש זה?")) return;
  try {
    await fetchWithAuth(`${BASE_URL}/user/admin/delete/${id}`, { method: "DELETE" });
    loadUsers(searchInput.value.trim());
  } catch (err) {
    adminMessage.textContent = "שגיאה במחיקה: " + err.message;
  }
}

btnSearch.addEventListener("click", () => loadUsers(searchInput.value.trim()));
btnClear.addEventListener("click", () => {
  searchInput.value = "";
  loadUsers();
});

// ====================================================
// 🍎 ניהול מאכלים
// ====================================================
const foodTableBody = document.getElementById("foodTableBody");
const foodSearchInput = document.getElementById("foodSearchInput");
const btnFoodSearch = document.getElementById("btnFoodSearch");
const btnFoodClear = document.getElementById("btnFoodClear");
const btnAddFood = document.getElementById("btnAddFood");
const foodMessage = document.getElementById("foodMessage");

async function loadFoods(query = "") {
  try {
    foodMessage.textContent = "";
    const endpoint = query
      ? `${BASE_URL}/food/search?name=${encodeURIComponent(query)}`
      : `${BASE_URL}/food`;
    const foods = await fetchWithAuth(endpoint);
    renderFoods(foods);
  } catch (err) {
    foodMessage.textContent = "שגיאה בטעינת המאכלים: " + err.message;
  }
}

function renderFoods(foods) {
  foodTableBody.innerHTML = "";
  if (!foods || foods.length === 0) {
    foodTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;">אין מאכלים</td></tr>`;
    return;
  }

  foods.forEach((food) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${food.name}</td>
      <td>${food.calories}</td>
      <td>${food.description || ""}</td>
      <td>
        ${
          food.image
            ? `<img src="${food.image}" alt="${food.name}" style="width:50px;height:50px;object-fit:cover;border-radius:4px;">`
            : "-"
        }
      </td>
      <td>
        <button class="btn btn-warning editFood" data-id="${food._id}">ערוך</button>
        <button class="btn btn-danger deleteFood" data-id="${food._id}">מחק</button>
      </td>
    `;
    foodTableBody.appendChild(tr);
  });

  document.querySelectorAll(".editFood").forEach((btn) =>
    btn.addEventListener("click", onEditFood)
  );
  document.querySelectorAll(".deleteFood").forEach((btn) =>
    btn.addEventListener("click", onDeleteFood)
  );
}

btnFoodSearch.addEventListener("click", () =>
  loadFoods(foodSearchInput.value.trim())
);
btnFoodClear.addEventListener("click", () => {
  foodSearchInput.value = "";
  loadFoods();
});

// ➕ הוספת מאכל חדש
btnAddFood.addEventListener("click", async () => {
  const name = prompt("שם המאכל:");
  if (!name) return;
  const calories = parseInt(prompt("כמות קלוריות:"));
  if (isNaN(calories)) return alert("אנא הזן מספר תקין");
  const description = prompt("תיאור (לא חובה):");
  const image = prompt("קישור לתמונה (לא חובה):");

  try {
    await fetchWithAuth(`${BASE_URL}/food/add`, {
      method: "POST",
      body: JSON.stringify({ name, calories, description, image }),
    });
    loadFoods();
  } catch (err) {
    foodMessage.textContent = "שגיאה בהוספה: " + err.message;
  }
});

// ✏️ עריכת מאכל קיים
async function onEditFood(e) {
  const id = e.target.dataset.id;
  const name = prompt("שם חדש:");
  const calories = parseInt(prompt("קלוריות:"));
  const description = prompt("תיאור:");
  const image = prompt("קישור לתמונה:");
  try {
    await fetchWithAuth(`${BASE_URL}/food/update/${id}`, {
      method: "PUT",
      body: JSON.stringify({ name, calories, description, image }),
    });
    loadFoods();
  } catch (err) {
    foodMessage.textContent = "שגיאה בעדכון: " + err.message;
  }
}

// 🗑️ מחיקת מאכל
async function onDeleteFood(e) {
  const id = e.target.dataset.id;
  if (!confirm("למחוק מאכל זה?")) return;
  try {
    await fetchWithAuth(`${BASE_URL}/food/delete/${id}`, {
      method: "DELETE",
    });
    loadFoods();
  } catch (err) {
    foodMessage.textContent = "שגיאה במחיקה: " + err.message;
  }
}

// ====================================================
// 🔄 טאבים והתחלה
// ====================================================
document.querySelectorAll(".tab-button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-button").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((tab) => tab.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

btnLogout.addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "login.html";
});

loadUsers();
loadFoods();
