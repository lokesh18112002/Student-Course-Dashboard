console.log("SPA script loaded!");

// ===== DOM ELEMENTS =====
const signupSection = document.getElementById("signupSection");
const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");

const goToLogin = document.getElementById("goToLogin");
const goToSignup = document.getElementById("goToSignup");

const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");

const logoutBtn = document.getElementById("logoutBtn");
const searchBox = document.getElementById("searchBox");
const courseContainer = document.getElementById("courseContainer");

// ===== COURSES DATA =====
const courses = [
  { name: "Web Development", instructor: "Mr. Sharma", progress: 80 },
  { name: "Data Structures", instructor: "Ms. Gupta", progress: 65 },
  { name: "Database Systems", instructor: "Mr. Patel", progress: 40 },
  { name: "AI Fundamentals", instructor: "Dr. Mehta", progress: 55 },
  { name: "Operating Systems", instructor: "Mr. Verma", progress: 70 },
];

// ===== FUNCTIONS =====
function showSection(section) {
  signupSection.style.display = "none";
  loginSection.style.display = "none";
  dashboardSection.style.display = "none";

  section.style.display = "block";
}

function renderCourses(list) {
  courseContainer.innerHTML = "";
  list.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";
    card.innerHTML = `
      <h2>${course.name}</h2>
      <p><strong>Instructor:</strong> ${course.instructor}</p>
      <div class="progress-bar">
        <div class="progress" style="width:${course.progress}%"></div>
      </div>
      <p>${course.progress}% Completed</p>
    `;
    courseContainer.appendChild(card);
  });
}

// ===== NAVIGATION =====
goToLogin.addEventListener("click", e => {
  e.preventDefault();
  showSection(loginSection);
});

goToSignup.addEventListener("click", e => {
  e.preventDefault();
  showSection(signupSection);
});

// ===== SIGNUP =====
signupForm.addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  if (!email || !password) {
    alert("Please fill in all fields!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    alert("User already exists! Please login.");
    showSection(loginSection);
    return;
  }

  users.push({ email, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Signup successful! Please login now.");
  showSection(loginSection);
});

// ===== LOGIN =====
loginForm.addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const validUser = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

  if (validUser) {
    localStorage.setItem("loggedInUser", validUser.email);
    alert("Login successful!");
    showSection(dashboardSection);
    renderCourses(courses);
  } else {
    alert("Invalid email or password!");
  }
});

// ===== DASHBOARD SEARCH =====
searchBox.addEventListener("input", e => {
  const value = e.target.value.toLowerCase();
  const filtered = courses.filter(c => c.name.toLowerCase().includes(value));
  renderCourses(filtered);
});

// ===== LOGOUT =====
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("loggedInUser");
  alert("Logged out successfully!");
  showSection(loginSection);
});

// ===== PERSISTENT LOGIN =====
window.addEventListener("load", () => {
  const loggedUser = localStorage.getItem("loggedInUser");
  if (loggedUser) {
    showSection(dashboardSection);
    renderCourses(courses);
  } else {
    showSection(signupSection);
  }
});
