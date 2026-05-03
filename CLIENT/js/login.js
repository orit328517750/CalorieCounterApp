



// document.getElementById("loginForm").addEventListener("submit", async (e) => {
//   e.preventDefault();

//   const email = document.getElementById("email").value.trim();
//   const password = document.getElementById("password").value.trim();

//   if (!email || !password) {
//     alert("נא למלא את כל השדות");
//     return;
//   }

//   try {
//     const res = await fetch("http://localhost:3000/user/login", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ username: email, password }) // אם ההתחברות לפי username
//     });

//     if (!res.ok) {
//       const msg = await res.text();
//       throw new Error(msg || "שגיאה בהתחברות");
//     }

//     const data = await res.json();

//     // שמירת טוקן ותפקיד
//     localStorage.setItem("token", data.token);
//     localStorage.setItem("role", data.user.role);
//     localStorage.setItem("username", data.user.username);

//     // ניתוב לפי תפקיד
//     if (data.user.role === "admin") {
//       window.location.href = "../HTML/admin-panel.html";
//     } else {
//       window.location.href = "../HTML/dashboard.html";
//     }

//   } catch (err) {
//     console.error(err);
//     alert("שגיאה בהתחברות: " + err.message);
//   }
// });

document.getElementById("loginForm").addEventListener("submit", async (e) => {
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

    // ✅ שמירת פרטים
    localStorage.setItem("token", data.token);
    localStorage.setItem("username", data.user.username);
    localStorage.setItem("role", data.user.role);

    // ✅ ניתוב לפי תפקיד
    if (data.user.role === "admin") {
      window.location.href = "admin-panel.html";
    } else {
      window.location.href = "dashboard.html";
    }
  } catch (err) {
    errorContainer.textContent = err.message;
  }
});
