const API = "http://localhost:3000/api";

/* LOGIN */
async function login() {
  const res = await fetch(API + "/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  });

  if (!res.ok) {
    error.innerText = "Invalid credentials";
    return;
  }

  location.href = "dashboard.html";
}

/* LOGOUT */
function logout() {
  document.cookie = "token=; Max-Age=0";
  location.href = "login.html";
}

/* ROLE BASED UI */
async function loadDashboard() {
  const res = await fetch(API + "/me");
  const user = await res.json();

  document.getElementById("welcome").innerText =
    `Welcome ${user.name} (${user.role})`;

  if (user.role === "user") {
    document.querySelectorAll(".admin-only").forEach(e => e.remove());
  }
}

/* AUTO LOAD */
if (location.pathname.includes("dashboard")) loadDashboard();
