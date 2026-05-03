document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("name").value; // שינוי כאן
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const errorContainer = document.getElementById("errorContainer");

  if (!username || !email || !password || !confirmPassword) {
    errorContainer.textContent = "נא למלא את כל השדות";
    return;
  }

  if (password !== confirmPassword) {
    errorContainer.textContent = "הסיסמאות אינן תואמות";
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/user/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }), // כאן שינינו ל-username
    });

    if (!res.ok) {
      const errData = await res.json();
      throw new Error(errData.message || "שגיאה בהרשמה");
    }

    const data = await res.json();

    // ✅ שמירת טוקן ופרטי המשתמש
    localStorage.setItem("token", data.token);
    localStorage.setItem("username", data.user.username);

    alert("נרשמת בהצלחה!");
    window.location.href = "dashboard.html";

  } catch (err) {
    console.error(err);
    errorContainer.textContent = "שגיאה בהרשמה: " + err.message;
  }
});
