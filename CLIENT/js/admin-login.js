
document.getElementById("adminLoginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorContainer = document.getElementById("errorContainer");

  if (!username || !password) {
    errorContainer.textContent = "נא למלא את כל השדות";
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/user/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message || "שגיאה בהתחברות");

    if (data.user.role !== "admin") {
      throw new Error("אין לך הרשאה להיכנס לאזור הניהול");
    }

    // ✅ שמירה והפניה
    localStorage.setItem("token", data.token);
    localStorage.setItem("username", data.user.username);
    localStorage.setItem("role", data.user.role);

    window.location.href = "admin-panel.html";
  } catch (err) {
    errorContainer.textContent = err.message;
  }
});
// admin-login.js
// וודא/י לשנות את BASE_URL אם השרת רץ במקום אחר
const BASE_URL = "http://localhost:3000";

document.getElementById("adminLoginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errorContainer = document.getElementById("errorContainer");
  errorContainer.textContent = "";

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!username || !password) {
    errorContainer.textContent = "נא למלא שם משתמש וסיסמה";
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/user/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    if (!res.ok) {
      // נסה לקרוא הודעת שגיאה מהשרת
      let errText = "שגיאה בהתחברות";
      try {
        const data = await res.json();
        if (data && data.message) errText = data.message;
      } catch (err) {}
      throw new Error(errText);
    }

    const data = await res.json();
    // צריך לקבל: { token: "...", user: { username, role, ... } }
    if (!data.token || !data.user) throw new Error("פורמט תשובה לא צפוי מהשרת");

    // שמירת טוקן ומידע מקומי
    localStorage.setItem("token", data.token);
    localStorage.setItem("username", data.user.username || "");
    localStorage.setItem("role", data.user.role || "user");

    // אם המשתמש לא מנהל — נחסום
    if (data.user.role !== "admin") {
      errorContainer.textContent = "אין לך הרשאות מנהל";
      // ננקה טוקן שנשמר בטעות
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      return;
    }

    // הצלחנו — נניע ל־admin-panel (מסלול מוחלט)
    window.location.href = "/html/admin-panel.html";

  } catch (err) {
    console.error(err);
    errorContainer.textContent = "שגיאה: " + err.message;
  }
});
