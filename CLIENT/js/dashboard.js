// const BASE_URL = "http://localhost:3000";
// const token = localStorage.getItem("token");

// // basic auth wrapper
// async function fetchWithAuth(url, options = {}) {
//   options.headers = options.headers || {};
//   if (token) options.headers["Authorization"] = `Bearer ${token}`;
//   if (!options.method || ["POST","PUT","PATCH"].includes(options.method)) {
//     options.headers["Content-Type"] = "application/json";
//   }
//   const res = await fetch(url, options);
//   if (!res.ok) {
//     const text = await res.text().catch(()=>"");
//     let msg = text;
//     try { msg = JSON.parse(text).message || text; } catch(e){}
//     throw new Error(msg || `HTTP ${res.status}`);
//   }
//   if (res.status === 204) return null;
//   const ct = res.headers.get("content-type") || "";
//   return ct.includes("application/json") ? res.json() : res.text();
// }

// // DOM elements
// const welcomeText = document.getElementById("welcomeText");
// const btnLogout = document.getElementById("btnLogout");

// const caloriesConsumedEl = document.getElementById("caloriesConsumed");
// const dailyGoalEl = document.getElementById("dailyGoal");
// const percentageEl = document.getElementById("percentage");
// const remainingEl = document.getElementById("remaining");
// const progressCircle = document.getElementById("progressCircle");

// const currentGoalEl = document.getElementById("currentGoal");
// const btnChangeGoal = document.getElementById("btnChangeGoal");
// const goalModal = document.getElementById("goalModal");
// const goalForm = document.getElementById("goalForm");
// const newGoalInput = document.getElementById("newGoal");
// const closeGoalModal = document.getElementById("closeGoalModal");

// const foodSearchInput = document.getElementById("foodSearchInput");
// const btnFoodSearch = document.getElementById("btnFoodSearch");
// const btnFoodClear = document.getElementById("btnFoodClear");
// const btnShowAllFoods = document.getElementById("btnShowAllFoods");
// const searchResults = document.getElementById("searchResults");
// const loaderEl = document.getElementById("loader");
// const todayFoodsList = document.getElementById("todayFoodsList");


// // user info
// const username = localStorage.getItem("username") || "משתמש";
// welcomeText.textContent = `שלום, ${username}`;

// // utility
// function showModal(el) { el.classList.add("active"); }
// function hideModal(el) { el.classList.remove("active"); }

// function showLoader() { if (loaderEl) loaderEl.style.display = "block"; }
// function hideLoader() { if (loaderEl) loaderEl.style.display = "none"; }

// function setCircleProgress(percent) {
//   const radius = 88;
//   const circumference = 2 * Math.PI * radius;
//   if (progressCircle) {
//     progressCircle.style.strokeDasharray = circumference;
//     const offset = circumference * (1 - percent / 100);
//     progressCircle.style.strokeDashoffset = offset;
//   }
// }

// // load dashboard
// async function loadDashboard() {
//   try {
//     const [goalResp, basketResp] = await Promise.allSettled([
//       fetchWithAuth(`${BASE_URL}/goal`),
//       fetchWithAuth(`${BASE_URL}/basket/today`)
//     ]);

//     let goal = null;
//     let basket = null;
//     if (goalResp.status === "fulfilled") goal = goalResp.value;
//     if (basketResp.status === "fulfilled") basket = basketResp.value;

//     const dailyGoal = (goal && (goal.goal || goal.dailyGoal)) || 2000;
//     const consumed = (basket && (basket.totalCalories || basket.consumed)) || 0;

//     dailyGoalEl.textContent = dailyGoal;
//     currentGoalEl.textContent = dailyGoal;
//     newGoalInput.value = dailyGoal;

//     caloriesConsumedEl.textContent = Math.round(consumed);
//     const percent = dailyGoal ? Math.min((consumed / dailyGoal) * 100, 100) : 0;
//     percentageEl.textContent = Math.round(percent) + "%";
//     remainingEl.textContent = Math.max(Math.round(dailyGoal - consumed), 0);
//     setCircleProgress(percent);

//     renderTodayFoods((basket && (basket.items || basket.foods)) || []);
//   } catch (err) {
//     console.error("loadDashboard error:", err);
//   }
// }




// //////////////ניסוי/עובד!!!/////
// // === פונקציה מעודכנת להצגת המאכלים שנצרכו היום ===
// function renderTodayFoods(items) {
//   if (!todayFoodsList) return;
//   todayFoodsList.innerHTML = "";

//   if (!items || items.length === 0) {
//     todayFoodsList.innerHTML = `
//       <div class="empty-state">
//         <div class="empty-state-icon">🍽️</div>
//         <p>עדיין לא הוספת מאכלים היום</p>
//         <p class="text-muted">לחץ על "חפש והוסף" כדי להתחיל</p>
//       </div>
//     `;
//     return;
//   }

//   items.forEach(it => {
//     const itemCalories = Math.round(it.calories || it.totalCalories || 0);
//     const imageUrl =
//       it.image || it.imageUrl || it.food?.image || "https://via.placeholder.com/80?text=Food";

//     const isCustom = !it.foodId; // אם אין foodId, זה מאכל מותאם אישית

//     const div = document.createElement("div");
//     div.className = "food-item";
//     div.innerHTML = `
//       <div class="food-info" style="display:flex;align-items:center;gap:12px;">
//         <img src="${imageUrl}" alt="${it.name}" class="food-image"
//              style="width:70px;height:70px;border-radius:10px;object-fit:cover;box-shadow:0 0 4px rgba(0,0,0,0.15);">
//         <div>
//           <div class="food-name" style="font-weight:600;">${it.name}</div>
//           <div class="food-details text-muted" style="font-size:0.9rem;">
//             ${it.grams || it.quantity || ""} גרם • ${itemCalories} קלוריות
//           </div>
//         </div>
//       </div>
//       <div style="display:flex;gap:8px;align-items:center;">
//          <button class="btn btn-ghost btn-small btn-edit" 
//                  data-id="${it.foodId || it._id || it.food}" 
//                  data-custom="${isCustom}">✏️</button>
//          <button class="btn btn-danger btn-small btn-delete" 
//                  data-id="${it.foodId || it._id || it.food}">🗑️</button>
//       </div>
//     `;
//     todayFoodsList.appendChild(div);
//   });

//   document.querySelectorAll(".btn-delete").forEach(btn => {
//     btn.addEventListener("click", onDeleteConsumed);
//   });
//   document.querySelectorAll(".btn-edit").forEach(btn => {
//     btn.addEventListener("click", onEditConsumed);
//   });
// }











// // delete consumed item
// async function onDeleteConsumed(e) {
//   const id = e.currentTarget.dataset.id;
//   if (!confirm("האם למחוק פריט זה מהסל?")) return;
//   try {
//     await fetchWithAuth(`${BASE_URL}/basket/${id}`, { method: "DELETE" });
//     await loadDashboard();
//   } catch (err) {
//     alert("שגיאה במחיקה: " + err.message);
//   }
// }



// ///////////// עובד!!ניסוי/////////
// // edit consumed item - סופית לשני סוגי המאכלים
// async function onEditConsumed(e) {
//   const id = e.currentTarget.dataset.id;

//   const grams = parseInt(prompt("הזן כמות בגרמים (לדוגמה: 100):"));
//   if (!grams || isNaN(grams) || grams <= 0) return alert("כמות לא תקינה");

//   try {
//     // 1️⃣ שליפת סל יומי
//     const basket = await fetchWithAuth(`${BASE_URL}/basket/today`);

//     // 2️⃣ מציאת המאכל לפי id או foodId
//     const item = basket.items.find(
//       f => (f.foodId && f.foodId === id) || f._id === id
//     );
//     if (!item) return alert("לא ניתן למצוא את המאכל בסל");

//     // 3️⃣ מחיקה
//     await fetchWithAuth(`${BASE_URL}/basket/${id}`, { method: "DELETE" });

//     // 4️⃣ חישוב קלוריות מחדש לפי הגרמים החדשים
//     const caloriesPerGram = item.calories / item.grams;
//     const newCalories = caloriesPerGram * grams;

//     // 5️⃣ עדכון הסל עם הערכים החדשים
//     await fetchWithAuth(`${BASE_URL}/basket/add`, {
//       method: "POST",
//       body: JSON.stringify({
//         foodId: item.foodId || null, // אם מאכל רגיל יש foodId, אחרת null
//         name: item.name,
//         grams,
//         calories: newCalories,
//         image: item.image || "https://via.placeholder.com/80?text=Food"
//       })
//     });

//     // 6️⃣ רענון התצוגה
//     await loadDashboard();

//   } catch (err) {
//     alert("שגיאה בעדכון: " + err.message);
//   }
// }



// /////////////////////





// // search & add foods
// if (btnFoodSearch) btnFoodSearch.addEventListener("click", async () => {
//   const q = foodSearchInput.value.trim();
//   await searchFoods(q);
// });
// if (btnFoodClear) btnFoodClear.addEventListener("click", () => {
//   foodSearchInput.value = "";
//   searchResults.innerHTML = "";
// });
// if (btnShowAllFoods) btnShowAllFoods.addEventListener("click", () => {
//   showAllFoods();
// });

// async function searchFoods(q) {
//   if (!searchResults) return;
//   try {
//     showLoader();
//     if (!q) {
//       searchResults.innerHTML = "<div class='text-muted'>הקלד שם לחיפוש</div>";
//       return;
//     }
//     let res;
//     try {
//       res = await fetchWithAuth(`${BASE_URL}/food/search?q=${encodeURIComponent(q)}`);
//     } catch (err) {
//       res = await fetchWithAuth(`${BASE_URL}/food/search?name=${encodeURIComponent(q)}`);
//     }
//     renderSearchResults(res || []);
//   } catch (err) {
//     searchResults.innerHTML = `<div class="alert">שגיאה בחיפוש: ${err.message}</div>`;
//   } finally {
//     hideLoader();
//   }
// }

// async function showAllFoods() {
//   if (!searchResults) return;
//   try {
//     showLoader();
//     const foods = await fetchWithAuth(`${BASE_URL}/food`);
//     renderSearchResults(foods || []);
//   } catch (err) {
//     searchResults.innerHTML = `<div class="alert">שגיאה בטעינת המאכלים: ${err.message}</div>`;
//   } finally {
//     hideLoader();
//   }
// }
// // === הוספת מאכל אחר רק לסל היומי (לא נשמר במאגר הכללי) ===
// const btnCustomFood = document.getElementById("btnCustomFood");
// if (btnCustomFood) btnCustomFood.addEventListener("click", onAddCustomFood);

// async function onAddCustomFood() {
//   const name = prompt("שם המאכל:");
//   if (!name || !name.trim()) return alert("אנא הזן שם מאכל");

//   const caloriesPer100 = parseFloat(prompt("קלוריות ל-100 גרם:"));
//   if (isNaN(caloriesPer100) || caloriesPer100 <= 0)
//     return alert("ערך קלוריות לא תקין");

//   const grams = parseFloat(prompt("כמה גרם אכלת?"));
//   if (isNaN(grams) || grams <= 0) return alert("כמות לא תקינה");

//   const image = prompt("הדבק כתובת תמונה (לא חובה):") || "";

//   const totalCalories = Math.round((caloriesPer100 * grams) / 100);

//   try {
//     // הוספה ישירה לסל של המשתמש, בלי להוסיף למאגר הכללי
//     await fetchWithAuth(`${BASE_URL}/basket/add`, {
//       method: "POST",
//       body: JSON.stringify({
//         foodId: null, // אין מאכל קיים במאגר
//         name,
//         grams,
//         calories: totalCalories,
//         image,
//         custom: true, // מסמן שזה מאכל מותאם אישית
//       }),
//     });

//     await loadDashboard();
//     alert(`המאכל "${name}" נוסף בהצלחה לסל! (${totalCalories} קלוריות)`);
//   } catch (err) {
//     alert("שגיאה בהוספת המאכל: " + err.message);
//   }
// }







// function renderSearchResults(foods) {
//   if (!searchResults) return;
//   searchResults.innerHTML = "";
//   if (!foods || foods.length === 0) {
//     searchResults.innerHTML = `<div class="empty-state"><p>לא נמצאו מאכלים</p></div>`;
//     return;
//   }
//   foods.forEach(food => {
//     const card = document.createElement("div");
//     card.className = "food-card";
//     card.innerHTML = `
//       <div class="food-card-content" style="align-items:center;">
//         <img src="${food.image || food.imageUrl || 'https://via.placeholder.com/100'}" alt="${food.name}" class="food-image"
//              style="width:80px;height:80px;object-fit:cover;border-radius:8px;margin-left:8px;">
//         <div style="flex:1;text-align:right;">
//           <div style="font-weight:600">${food.name}</div>
//           <div class="text-muted">${food.calories} קלוריות ל-100 גרם</div>
//         </div>
//         <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-start;">
//           <button class="btn btn-primary btn-add" data-id="${food._id}">הוסף</button>
//         </div>
//       </div>
//     `;
//     searchResults.appendChild(card);
//   });

//   document.querySelectorAll(".btn-add").forEach(btn => {
//     btn.addEventListener("click", onAddFoodFromSearch);
//   });
// }

// async function onAddFoodFromSearch(e) {
//   const id = e.currentTarget.dataset.id;
//   const grams = parseInt(prompt("הזן כמות בגרמים (לדוגמה: 100)"));
//   if (!grams || isNaN(grams) || grams <= 0) return alert("אנא הזן כמות תקינה");
//   try {
//     await fetchWithAuth(`${BASE_URL}/basket/add`, {
//       method: "POST",
//       body: JSON.stringify({ foodId: id, grams })
//     });
//     await loadDashboard();
//   } catch (err) {
//     alert("שגיאה בהוספה: " + err.message);
//   }
// }

// // goal handlers
// if (btnChangeGoal) btnChangeGoal.addEventListener("click", () => showModal(goalModal));
// if (closeGoalModal) closeGoalModal.addEventListener("click", () => hideModal(goalModal));

// if (goalForm) goalForm.addEventListener("submit", async ev => {
//   ev.preventDefault();
//   const newGoal = parseInt(newGoalInput.value);
//   if (!newGoal || newGoal <= 0) return alert("יעד לא תקין");
//   try {
//     await fetchWithAuth(`${BASE_URL}/goal`, {
//       method: "POST",
//       body: JSON.stringify({ dailyGoal: newGoal })
//     });
//     hideModal(goalModal);
//     await loadDashboard();
//   } catch (err) {
//     alert("שגיאה בעדכון היעד: " + err.message);
//   }
// });


// // logout
// if (btnLogout)
//   btnLogout.addEventListener("click", () => {
//     if (!confirm("האם לאפס את ההתחברות ולצאת?")) return;
//     localStorage.removeItem("token");
//     localStorage.removeItem("username");
//     window.location.href = "login.html";
//   });

// // initial load
// loadDashboard();


////////////////////////ניסוי//////////////
const BASE_URL = "http://localhost:3000";
const token = localStorage.getItem("token");

// basic auth wrapper
async function fetchWithAuth(url, options = {}) {
  options.headers = options.headers || {};
  if (token) options.headers["Authorization"] = `Bearer ${token}`;
  if (!options.method || ["POST","PUT","PATCH"].includes(options.method)) {
    options.headers["Content-Type"] = "application/json";
  }
  const res = await fetch(url, options);
  if (!res.ok) {
    const text = await res.text().catch(()=>"");
    let msg = text;
    try { msg = JSON.parse(text).message || text; } catch(e){}
    throw new Error(msg || `HTTP ${res.status}`);
  }
  if (res.status === 204) return null;
  const ct = res.headers.get("content-type") || "";
  return ct.includes("application/json") ? res.json() : res.text();
}

// ============================================
// Custom Modal System - מערכת חלונות קופצים מותאמת אישית
// ============================================

const customModalEl = document.getElementById("customModal");
const customModalTitle = document.getElementById("customModalTitle");
const customModalMessage = document.getElementById("customModalMessage");
const customModalInputWrapper = document.getElementById("customModalInputWrapper");
const customModalInput = document.getElementById("customModalInput");
const customModalInputLabel = document.getElementById("customModalInputLabel");
const customModalConfirm = document.getElementById("customModalConfirm");
const customModalCancel = document.getElementById("customModalCancel");

let modalResolve = null;

function showCustomModal() {
  customModalEl.classList.add("active");
}

function hideCustomModal() {
  customModalEl.classList.remove("active");
  setTimeout(() => {
    customModalInputWrapper.style.display = "none";
    customModalInput.value = "";
  }, 300);
}

// Custom Alert - החלפת alert
function customAlert(message, title = "הודעה") {
  return new Promise((resolve) => {
    modalResolve = resolve;
    
    customModalTitle.textContent = title;
    customModalMessage.textContent = message;
    customModalInputWrapper.style.display = "none";
    customModalConfirm.textContent = "אישור";
    customModalCancel.style.display = "none";
    
    showCustomModal();
  });
}

// Custom Confirm - החלפת confirm
function customConfirm(message, title = "אישור") {
  return new Promise((resolve) => {
    modalResolve = resolve;
    
    customModalTitle.textContent = title;
    customModalMessage.textContent = message;
    customModalInputWrapper.style.display = "none";
    customModalConfirm.textContent = "אישור";
    customModalCancel.style.display = "inline-flex";
    
    showCustomModal();
  });
}

// Custom Prompt - החלפת prompt
function customPrompt(message, title = "", placeholder = "", type = "text") {
  return new Promise((resolve) => {
    const modal = document.getElementById("customModal");
    const titleEl = document.getElementById("customModalTitle");
    const msgEl = document.getElementById("customModalMessage");
    const wrapper = document.getElementById("customModalInputWrapper");
    const label = document.getElementById("customModalInputLabel");
    const input = document.getElementById("customModalInput");
    const confirmBtn = document.getElementById("customModalConfirm");
    const cancelBtn = document.getElementById("customModalCancel");

    // כותרת וטקסט
    titleEl.textContent = title;
    msgEl.textContent = message;

    // הפעלת שדה קלט
    wrapper.style.display = "block";
    label.textContent = placeholder;

    // הגדרה דינמית: text / number / url
    input.type = type;
    input.value = "";
    input.placeholder = placeholder;

    // הצגת כפתור ביטול
    cancelBtn.style.display = "inline-block";

    modal.classList.add("active");

    const cleanup = () => {
      modal.classList.remove("active");
      confirmBtn.onclick = null;
      cancelBtn.onclick = null;
    };

    confirmBtn.onclick = () => {
      const val = input.value.trim();
      cleanup();
      resolve(val);
    };

    cancelBtn.onclick = () => {
      cleanup();
      resolve(null);
    };
  });
}


// Modal event handlers
customModalConfirm.addEventListener("click", () => {
  if (customModalInputWrapper.style.display === "block") {
    // Prompt mode
    const value = customModalInput.value;
    hideCustomModal();
    if (modalResolve) modalResolve(value);
  } else if (customModalCancel.style.display === "none") {
    // Alert mode
    hideCustomModal();
    if (modalResolve) modalResolve(true);
  } else {
    // Confirm mode
    hideCustomModal();
    if (modalResolve) modalResolve(true);
  }
  modalResolve = null;
});

customModalCancel.addEventListener("click", () => {
  hideCustomModal();
  if (modalResolve) modalResolve(false);
  modalResolve = null;
});

// Close on overlay click
customModalEl.addEventListener("click", (e) => {
  if (e.target === customModalEl || e.target.classList.contains("custom-modal-overlay")) {
    hideCustomModal();
    if (modalResolve) modalResolve(false);
    modalResolve = null;
  }
});

// Handle Enter key in prompt
customModalInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    customModalConfirm.click();
  }
});

// ============================================
// End Custom Modal System
// ============================================

// DOM elements
const welcomeText = document.getElementById("welcomeText");
const btnLogout = document.getElementById("btnLogout");

const caloriesConsumedEl = document.getElementById("caloriesConsumed");
const dailyGoalEl = document.getElementById("dailyGoal");
const percentageEl = document.getElementById("percentage");
const remainingEl = document.getElementById("remaining");
const progressCircle = document.getElementById("progressCircle");

const currentGoalEl = document.getElementById("currentGoal");
const btnChangeGoal = document.getElementById("btnChangeGoal");
const goalModal = document.getElementById("goalModal");
const goalForm = document.getElementById("goalForm");
const newGoalInput = document.getElementById("newGoal");
const closeGoalModal = document.getElementById("closeGoalModal");

const foodSearchInput = document.getElementById("foodSearchInput");
const btnFoodSearch = document.getElementById("btnFoodSearch");
const btnFoodClear = document.getElementById("btnFoodClear");
const btnShowAllFoods = document.getElementById("btnShowAllFoods");
const searchResults = document.getElementById("searchResults");
const loaderEl = document.getElementById("loader");
const todayFoodsList = document.getElementById("todayFoodsList");

// user info
const username = localStorage.getItem("username") || "משתמש";
welcomeText.textContent = `שלום, ${username}`;

// utility
function showModal(el) { el.classList.add("active"); }
function hideModal(el) { el.classList.remove("active"); }

function showLoader() { if (loaderEl) loaderEl.style.display = "block"; }
function hideLoader() { if (loaderEl) loaderEl.style.display = "none"; }

function setCircleProgress(percent) {
  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  if (progressCircle) {
    progressCircle.style.strokeDasharray = circumference;
    const offset = circumference * (1 - percent / 100);
    progressCircle.style.strokeDashoffset = offset;
  }
}

// load dashboard
async function loadDashboard() {
  try {
    const [goalResp, basketResp] = await Promise.allSettled([
      fetchWithAuth(`${BASE_URL}/goal`),
      fetchWithAuth(`${BASE_URL}/basket/today`)
    ]);

    let goal = null;
    let basket = null;
    if (goalResp.status === "fulfilled") goal = goalResp.value;
    if (basketResp.status === "fulfilled") basket = basketResp.value;

    const dailyGoal = (goal && (goal.goal || goal.dailyGoal)) || 2000;
    const consumed = (basket && (basket.totalCalories || basket.consumed)) || 0;

    dailyGoalEl.textContent = dailyGoal;
    currentGoalEl.textContent = dailyGoal;
    newGoalInput.value = dailyGoal;

    caloriesConsumedEl.textContent = Math.round(consumed);
    const percent = dailyGoal ? Math.min((consumed / dailyGoal) * 100, 100) : 0;
    percentageEl.textContent = Math.round(percent) + "%";
    remainingEl.textContent = Math.max(Math.round(dailyGoal - consumed), 0);
    setCircleProgress(percent);

    renderTodayFoods((basket && (basket.items || basket.foods)) || []);
  } catch (err) {
    console.error("loadDashboard error:", err);
  }
}

// === פונקציה מעודכנת להצגת המאכלים שנצרכו היום ===
function renderTodayFoods(items) {
  if (!todayFoodsList) return;
  todayFoodsList.innerHTML = "";

  if (!items || items.length === 0) {
    todayFoodsList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🍽️</div>
        <p>עדיין לא הוספת מאכלים היום</p>
        <p class="text-muted">לחץ על "חפש והוסף" כדי להתחיל</p>
      </div>
    `;
    return;
  }

  items.forEach(it => {
    const itemCalories = Math.round(it.calories || it.totalCalories || 0);
    const imageUrl =
      it.image || it.imageUrl || it.food?.image || "https://via.placeholder.com/80?text=Food";

    const isCustom = !it.foodId;

    const div = document.createElement("div");
    div.className = "food-item";
    div.innerHTML = `
      <div class="food-info" style="display:flex;align-items:center;gap:12px;">
        <img src="${imageUrl}" alt="${it.name}" class="food-image"
             style="width:70px;height:70px;border-radius:10px;object-fit:cover;box-shadow:0 0 4px rgba(0,0,0,0.15);">
        <div>
          <div class="food-name" style="font-weight:600;">${it.name}</div>
          <div class="food-details text-muted" style="font-size:0.9rem;">
            ${it.grams || it.quantity || ""} גרם • ${itemCalories} קלוריות
          </div>
        </div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
         <button class="btn btn-ghost btn-small btn-edit" 
                 data-id="${it.foodId || it._id || it.food}" 
                 data-custom="${isCustom}">✏️</button>
         <button class="btn btn-danger btn-small btn-delete" 
                 data-id="${it.foodId || it._id || it.food}">🗑️</button>
      </div>
    `;
    todayFoodsList.appendChild(div);
  });

  document.querySelectorAll(".btn-delete").forEach(btn => {
    btn.addEventListener("click", onDeleteConsumed);
  });
  document.querySelectorAll(".btn-edit").forEach(btn => {
    btn.addEventListener("click", onEditConsumed);
  });
}

// delete consumed item
async function onDeleteConsumed(e) {
  const id = e.currentTarget.dataset.id;
  const confirmed = await customConfirm("האם למחוק פריט זה מהסל?", "אישור מחיקה");
  if (!confirmed) return;
  
  try {
    await fetchWithAuth(`${BASE_URL}/basket/${id}`, { method: "DELETE" });
    await loadDashboard();
  } catch (err) {
    await customAlert("שגיאה במחיקה: " + err.message, "שגיאה");
  }
}

// edit consumed item - סופית לשני סוגי המאכלים
async function onEditConsumed(e) {
  const id = e.currentTarget.dataset.id;

  const gramsStr = await customPrompt(
    "הזן כמות חדשה בגרמים",
    "עדכון כמות",
    "כמות בגרמים (לדוגמה: 100)"
  );
  
  if (!gramsStr) return;
  
  const grams = parseInt(gramsStr);
  if (isNaN(grams) || grams <= 0) {
    await customAlert("כמות לא תקינה", "שגיאה");
    return;
  }

  try {
    // 1️⃣ שליפת סל יומי
    const basket = await fetchWithAuth(`${BASE_URL}/basket/today`);

    // 2️⃣ מציאת המאכל לפי id או foodId
    const item = basket.items.find(
      f => (f.foodId && f.foodId === id) || f._id === id
    );
    
    if (!item) {
      await customAlert("לא ניתן למצוא את המאכל בסל", "שגיאה");
      return;
    }

    // 3️⃣ מחיקה
    await fetchWithAuth(`${BASE_URL}/basket/${id}`, { method: "DELETE" });

    // 4️⃣ חישוב קלוריות מחדש לפי הגרמים החדשים
    const caloriesPerGram = item.calories / item.grams;
    const newCalories = caloriesPerGram * grams;

    // 5️⃣ עדכון הסל עם הערכים החדשים
    await fetchWithAuth(`${BASE_URL}/basket/add`, {
      method: "POST",
      body: JSON.stringify({
        foodId: item.foodId || null,
        name: item.name,
        grams,
        calories: newCalories,
        image: item.image || "https://via.placeholder.com/80?text=Food"
      })
    });

    // 6️⃣ רענון התצוגה
    await loadDashboard();

  } catch (err) {
    await customAlert("שגיאה בעדכון: " + err.message, "שגיאה");
  }
}

// search & add foods
if (btnFoodSearch) btnFoodSearch.addEventListener("click", async () => {
  const q = foodSearchInput.value.trim();
  await searchFoods(q);
});

if (btnFoodClear) btnFoodClear.addEventListener("click", () => {
  foodSearchInput.value = "";
  searchResults.innerHTML = "";
});

if (btnShowAllFoods) btnShowAllFoods.addEventListener("click", () => {
  showAllFoods();
});

async function searchFoods(q) {
  if (!searchResults) return;
  try {
    showLoader();
    if (!q) {
      searchResults.innerHTML = "<div class='text-muted'>הקלד שם לחיפוש</div>";
      return;
    }
    let res;
    try {
      res = await fetchWithAuth(`${BASE_URL}/food/search?q=${encodeURIComponent(q)}`);
    } catch (err) {
      res = await fetchWithAuth(`${BASE_URL}/food/search?name=${encodeURIComponent(q)}`);
    }
    renderSearchResults(res || []);
  } catch (err) {
    searchResults.innerHTML = `<div class="alert">שגיאה בחיפוש: ${err.message}</div>`;
  } finally {
    hideLoader();
  }
}

async function showAllFoods() {
  if (!searchResults) return;
  try {
    showLoader();
    const foods = await fetchWithAuth(`${BASE_URL}/food`);
    renderSearchResults(foods || []);
  } catch (err) {
    searchResults.innerHTML = `<div class="alert">שגיאה בטעינת המאכלים: ${err.message}</div>`;
  } finally {
    hideLoader();
  }
}




// === הוספת מאכל אחר רק לסל היומי (לא נשמר במאגר הכללי) ===
const btnCustomFood = document.getElementById("btnCustomFood");
if (btnCustomFood) btnCustomFood.addEventListener("click", onAddCustomFood);

// מניעת ריצה כפולה – FLAG גלובלי
let isCustomFoodProcessActive = false;

async function onAddCustomFood() {
  if (isCustomFoodProcessActive) return; // מונע כפילות מוחלטת
  isCustomFoodProcessActive = true;

  let currentStep = 1;
  let foodData = {
    name: "",
    caloriesPer100: 0,
    grams: 0,
    image: ""
  };

  const modal = document.getElementById("customModal");
  const titleEl = document.getElementById("customModalTitle");
  const msgEl = document.getElementById("customModalMessage");
  const wrapper = document.getElementById("customModalInputWrapper");
  const label = document.getElementById("customModalInputLabel");
  const input = document.getElementById("customModalInput");
  const confirmBtn = document.getElementById("customModalConfirm");
  const cancelBtn = document.getElementById("customModalCancel");

  return new Promise((resolve) => {

    // מנקה את כל האירועים לגמרי
    function resetEvents() {
      const newConfirm = confirmBtn.cloneNode(true);
      const newCancel = cancelBtn.cloneNode(true);

      confirmBtn.parentNode.replaceChild(newConfirm, confirmBtn);
      cancelBtn.parentNode.replaceChild(newCancel, cancelBtn);

      return { newConfirm, newCancel };
    }

    let { newConfirm, newCancel } = resetEvents(); // ניקוי מוחלט

    function showStep() {
      modal.classList.add("active");
      wrapper.style.display = "block";
      newCancel.style.display = "inline-flex";

      switch (currentStep) {
        case 1:
          titleEl.textContent = "מאכל מותאם אישית - שם";
          msgEl.textContent = "הזן את שם המאכל";
          label.textContent = "שם המאכל";
          input.type = "text";
          input.value = "";
          input.placeholder = "לדוגמה: פיצה ביתית";
          break;

        case 2:
          titleEl.textContent = "מאכל מותאם אישית - קלוריות";
          msgEl.textContent = "כמה קלוריות יש ל-100 גרם?";
          label.textContent = "קלוריות ל־100 גרם";
          input.type = "number";
          input.value = "";
          input.placeholder = "לדוגמה: 250";
          break;

        case 3:
          titleEl.textContent = "מאכל מותאם אישית - כמות";
          msgEl.textContent = "כמה גרם אכלת?";
          label.textContent = "כמות בגרמים";
          input.type = "number";
          input.value = "";
          input.placeholder = "לדוגמה: 150";
          break;

        case 4:
          titleEl.textContent = "מאכל מותאם אישית - תמונה";
          msgEl.textContent = "הדבק קישור לתמונה (לא חובה)";
          label.textContent = "קישור תמונה";
          input.type = "text";
          input.value = "";
          input.placeholder = "https://example.com/image.jpg";
          break;
      }

      setTimeout(() => input.focus(), 150);
    }

    function cleanup() {
      modal.classList.remove("active");
      setTimeout(() => {
        wrapper.style.display = "none";
        input.value = "";
      }, 300);
      isCustomFoodProcessActive = false; // מאפשר שוב
    }

    function handleConfirm() {
      const value = input.value.trim();

      switch (currentStep) {
        case 1:
          if (!value) {
            customAlert("יש להזין שם מאכל", "שגיאה");
            return;
          }
          foodData.name = value;
          currentStep = 2;
          showStep();
          return;

        case 2:
          const calories = parseFloat(value);
          if (!value || isNaN(calories) || calories <= 0) {
            customAlert("ערך קלוריות לא תקין", "שגיאה");
            return;
          }
          foodData.caloriesPer100 = calories;
          currentStep = 3;
          showStep();
          return;

        case 3:
          const grams = parseFloat(value);
          if (!value || isNaN(grams) || grams <= 0) {
            customAlert("כמות לא תקינה", "שגיאה");
            return;
          }
          foodData.grams = grams;
          currentStep = 4;
          showStep();
          return;

        case 4:
          foodData.image = value || "";
          cleanup();
          saveFoodData();
          return;
      }
    }

    function handleCancel() {
      cleanup();
      resolve(false);
    }

    // הוספת מאזינים אחרי ניקוי מוחלט
    newConfirm.addEventListener("click", handleConfirm);
    newCancel.addEventListener("click", handleCancel);

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleConfirm();
      }
    });

    async function saveFoodData() {
      try {
        const totalCalories = Math.round(
          (foodData.caloriesPer100 * foodData.grams) / 100
        );

        await fetchWithAuth(`${BASE_URL}/basket/add`, {
          method: "POST",
          body: JSON.stringify({
            foodId: null,
            name: foodData.name,
            grams: foodData.grams,
            calories: totalCalories,
            image: foodData.image,
            custom: true
          })
        });

        await loadDashboard();

        await customAlert(
          `המאכל "${foodData.name}" נוסף בהצלחה!\n${foodData.grams} גרם | ${totalCalories} קלוריות`,
          "הצלחה"
        );

        resolve(true);
      } catch (err) {
        console.error(err);
        customAlert("שגיאה בהוספת המאכל", "שגיאה");
        resolve(false);
      }
    }

    showStep();
  });
}









// // === הוספת מאכל אחר רק לסל היומי (לא נשמר במאגר הכללי) ===
// const btnCustomFood = document.getElementById("btnCustomFood");
// if (btnCustomFood) btnCustomFood.addEventListener("click", onAddCustomFood);

// // פתרון חדש לגמרי - ללא שימוש ב-customPrompt
// async function onAddCustomFood() {
//   let currentStep = 1;
//   let foodData = {
//     name: "",
//     caloriesPer100: 0,
//     grams: 0,
//     image: ""
//   };

//   const modal = document.getElementById("customModal");
//   const titleEl = document.getElementById("customModalTitle");
//   const msgEl = document.getElementById("customModalMessage");
//   const wrapper = document.getElementById("customModalInputWrapper");
//   const label = document.getElementById("customModalInputLabel");
//   const input = document.getElementById("customModalInput");
//   const confirmBtn = document.getElementById("customModalConfirm");
//   const cancelBtn = document.getElementById("customModalCancel");

//   return new Promise((resolve) => {
    
//     function showStep() {
//       modal.classList.add("active");
//       wrapper.style.display = "block";
//       cancelBtn.style.display = "inline-flex";
      
//       switch(currentStep) {
//         case 1:
//           titleEl.textContent = "מאכל מותאם אישית - שם";
//           msgEl.textContent = "הזן את שם המאכל";
//           label.textContent = "שם המאכל";
//           input.type = "text";
//           input.value = "";
//           input.placeholder = "לדוגמה: פיצה ביתית";
//           break;
          
//         case 2:
//           titleEl.textContent = "מאכל מותאם אישית - קלוריות";
//           msgEl.textContent = "כמה קלוריות יש ל-100 גרם?";
//           label.textContent = "קלוריות ל-100 גרם";
//           input.type = "number";
//           input.value = "";
//           input.placeholder = "לדוגמה: 250";
//           break;
          
//         case 3:
//           titleEl.textContent = "מאכל מותאם אישית - כמות";
//           msgEl.textContent = "כמה גרם אכלת?";
//           label.textContent = "כמות בגרמים";
//           input.type = "number";
//           input.value = "";
//           input.placeholder = "לדוגמה: 150";
//           break;
          
//         case 4:
//           titleEl.textContent = "מאכל מותאם אישית - תמונה";
//           msgEl.textContent = "הדבק קישור לתמונה (אופציונלי)";
//           label.textContent = "קישור לתמונה";
//           input.type = "text";
//           input.value = "";
//           input.placeholder = "https://example.com/image.jpg";
//           break;
//       }
      
//       setTimeout(() => input.focus(), 150);
//     }

//     function cleanup() {
//       modal.classList.remove("active");
//       setTimeout(() => {
//         wrapper.style.display = "none";
//         input.value = "";
//       }, 300);
//     }

//     function handleConfirm() {
//       const value = input.value.trim();
      
//       switch(currentStep) {
//         case 1: // שם
//           if (!value) {
//             customAlert("יש להזין שם מאכל", "שגיאה");
//             return;
//           }
//           foodData.name = value;
//           currentStep = 2;
//           showStep();
//           break;
          
//         case 2: // קלוריות
//           const calories = parseFloat(value);
//           if (!value || isNaN(calories) || calories <= 0) {
//             customAlert("ערך קלוריות לא תקין", "שגיאה");
//             return;
//           }
//           foodData.caloriesPer100 = calories;
//           currentStep = 3;
//           showStep();
//           break;
          
//         case 3: // גרמים
//           const grams = parseFloat(value);
//           if (!value || isNaN(grams) || grams <= 0) {
//             customAlert("כמות לא תקינה", "שגיאה");
//             return;
//           }
//           foodData.grams = grams;
//           currentStep = 4;
//           showStep();
//           break;
          
//         case 4: // תמונה - סיום
//           foodData.image = value; // אפשר להשאיר ריק
//           cleanup();
//           saveFoodData();
//           break;
//       }
//     }

//     function handleCancel() {
//       cleanup();
//       resolve(false);
//     }

//     async function saveFoodData() {
//       try {
//         const totalCalories = Math.round((foodData.caloriesPer100 * foodData.grams) / 100);
        
//         await fetchWithAuth(`${BASE_URL}/basket/add`, {
//           method: "POST",
//           body: JSON.stringify({
//             foodId: null,
//             name: foodData.name,
//             grams: foodData.grams,
//             calories: totalCalories,
//             image: foodData.image || "",
//             custom: true
//           })
//         });

//         await loadDashboard();
//         await customAlert(
//           `המאכל "${foodData.name}" נוסף בהצלחה!\n${foodData.grams} גרם | ${totalCalories} קלוריות`,
//           "הצלחה"
//         );
//         resolve(true);
        
//       } catch (err) {
//         console.error("שגיאה בהוספת מאכל אישי:", err);
//         await customAlert("שגיאה בהוספת המאכל: " + err.message, "שגיאה");
//         resolve(false);
//       }
//     }

//     // הסרת event listeners קודמים
//     const newConfirmBtn = confirmBtn.cloneNode(true);
//     const newCancelBtn = cancelBtn.cloneNode(true);
//     confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
//     cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);

//     newConfirmBtn.addEventListener("click", handleConfirm);
//     newCancelBtn.addEventListener("click", handleCancel);

//     input.addEventListener("keydown", function enterHandler(e) {
//       if (e.key === "Enter") {
//         e.preventDefault();
//         handleConfirm();
//       }
//     });

//     // התחל מהשלב הראשון
//     showStep();
//   });
// }




// async function onAddCustomFood() {

//   // 1️⃣ שם המאכל
//   let name = await customPrompt(
//     "הזן את שם המאכל",
//     "מאכל מותאם אישית",
//     "שם המאכל",
//     "text"
//   );
//   if (name === null) return;    // בוטל
//   name = name.trim();
//   if (!name) {
//     await customAlert("יש להזין שם מאכל", "שגיאה");
//     return;
//   }

//   // 2️⃣ קלוריות ל-100 גרם
//   let caloriesPer100Str = await customPrompt(
//     "כמה קלוריות יש ל-100 גרם?",
//     "מאכל מותאם אישית",
//     "קלוריות ל-100 גרם",
//     "number"
//   );
//   if (caloriesPer100Str === null) return; // בוטל

//   const caloriesPer100 = parseFloat(caloriesPer100Str);
//   if (isNaN(caloriesPer100) || caloriesPer100 <= 0) {
//     await customAlert("ערך קלוריות לא תקין", "שגיאה");
//     return;
//   }

//   // 3️⃣ כמות בגרמים
//   let gramsStr = await customPrompt(
//     "כמה גרם אכלת?",
//     "מאכל מותאם אישית",
//     "כמות בגרמים",
//     "number"
//   );
//   if (gramsStr === null) return; // בוטל

//   const grams = parseFloat(gramsStr);
//   if (isNaN(grams) || grams <= 0) {
//     await customAlert("כמות לא תקינה", "שגיאה");
//     return;
//   }

//   // 4️⃣ תמונה (אופציונלי)
//   let image = await customPrompt(
//     "הדבק כתובת תמונה (אופציונלי)",
//     "מאכל מותאם אישית",
//     "קישור לתמונה (URL)",
//     "text"
//   );
//   if (image === null) image = "";  // אם המשתמש ביטל — לא להשתמש

//   // 5️⃣ חישוב קלוריות
//   const totalCalories = Math.round((caloriesPer100 * grams) / 100);

//   // 6️⃣ הוספה לסל
//   try {
//     await fetchWithAuth(`${BASE_URL}/basket/add`, {
//       method: "POST",
//       body: JSON.stringify({
//         foodId: null,
//         name,
//         grams,
//         calories: totalCalories,
//         image: image || "",
//         custom: true
//       })
//     });

//     await loadDashboard();
//     await customAlert(
//       `המאכל "${name}" נוסף בהצלחה! (${totalCalories} קלוריות)`,
//       "הצלחה"
//     );

//   } catch (err) {
//     await customAlert("שגיאה בהוספת המאכל: " + err.message, "שגיאה");
//   }
// }


function renderSearchResults(foods) {
  if (!searchResults) return;
  searchResults.innerHTML = "";
  if (!foods || foods.length === 0) {
    searchResults.innerHTML = `<div class="empty-state"><p>לא נמצאו מאכלים</p></div>`;
    return;
  }
  foods.forEach(food => {
    const card = document.createElement("div");
    card.className = "food-card";
    card.innerHTML = `
      <div class="food-card-content" style="align-items:center;">
        <img src="${food.image || food.imageUrl || 'https://via.placeholder.com/100'}" alt="${food.name}" class="food-image"
             style="width:80px;height:80px;object-fit:cover;border-radius:8px;margin-left:8px;">
        <div style="flex:1;text-align:right;">
          <div style="font-weight:600">${food.name}</div>
          <div class="text-muted">${food.calories} קלוריות ל-100 גרם</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-start;">
          <button class="btn btn-primary btn-add" data-id="${food._id}">הוסף</button>
        </div>
      </div>
    `;
    searchResults.appendChild(card);
  });

  document.querySelectorAll(".btn-add").forEach(btn => {
    btn.addEventListener("click", onAddFoodFromSearch);
  });
}

async function onAddFoodFromSearch(e) {
  const id = e.currentTarget.dataset.id;
  
  const gramsStr = await customPrompt(
    "כמה גרם אכלת מהמאכל?",
    "הוסף מאכל",
    "כמות בגרמים (לדוגמה: 100)"
  );
  
  if (!gramsStr) return;
  
  const grams = parseInt(gramsStr);
  if (isNaN(grams) || grams <= 0) {
    await customAlert("אנא הזן כמות תקינה", "שגיאה");
    return;
  }
  
  try {
    await fetchWithAuth(`${BASE_URL}/basket/add`, {
      method: "POST",
      body: JSON.stringify({ foodId: id, grams })
    });
    await loadDashboard();
  } catch (err) {
    await customAlert("שגיאה בהוספה: " + err.message, "שגיאה");
  }
}

// goal handlers
if (btnChangeGoal) btnChangeGoal.addEventListener("click", () => showModal(goalModal));
if (closeGoalModal) closeGoalModal.addEventListener("click", () => hideModal(goalModal));

if (goalForm) goalForm.addEventListener("submit", async ev => {
  ev.preventDefault();
  const newGoal = parseInt(newGoalInput.value);
  if (!newGoal || newGoal <= 0) {
    await customAlert("יעד לא תקין", "שגיאה");
    return;
  }
  try {
    await fetchWithAuth(`${BASE_URL}/goal`, {
      method: "POST",
      body: JSON.stringify({ dailyGoal: newGoal })
    });
    hideModal(goalModal);
    await loadDashboard();
  } catch (err) {
    await customAlert("שגיאה בעדכון היעד: " + err.message, "שגיאה");
  }
});

// logout
if (btnLogout)
  btnLogout.addEventListener("click", async () => {
    const confirmed = await customConfirm(
      "האם לאפס את ההתחברות ולצאת?",
      "התנתקות"
    );
    if (!confirmed) return;
    
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    window.location.href = "login.html";
  });

// initial load
loadDashboard();
