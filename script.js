window.onload = function() {
  alert("Welcome to the Skills Test!");
  document.getElementById("year").textContent = new Date().getFullYear();
  updateCount();
};

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let msg = document.getElementById("message").value.trim();
  let out = document.getElementById("formMessage");
  if(!name || !email || !msg) {
    out.textContent = "All fields are required!";
    out.style.color = "red";
  } else {
    out.textContent = "Form submitted successfully!";
    out.style.color = "green";
    let stored = JSON.parse(localStorage.getItem("submissions") || "[]");
    stored.push({name, email, msg});
    localStorage.setItem("submissions", JSON.stringify(stored));
    renderSubmissions();
  }
});

document.getElementById("themeToggle").addEventListener("click", function() {
  document.body.classList.toggle("dark");
});

function updateCount() {
  document.getElementById("studentCount").textContent =
    document.querySelectorAll("#studentBody tr").length;
}

document.getElementById("addStudentForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let name = document.getElementById("sName").value.trim();
  let age = document.getElementById("sAge").value.trim();
  let skill = document.getElementById("sSkill").value.trim();
  if(name && age && skill) {
    let row = document.createElement("tr");
    row.innerHTML = <td>${name}</td><td>${age}</td><td>${skill}</td>;
    document.getElementById("studentBody").appendChild(row);
    updateCount();
  }
});

function renderSubmissions() {
  let list = document.getElementById("submissionsList");
  let stored = JSON.parse(localStorage.getItem("submissions") || "[]");
  list.innerHTML = stored.map(s => <p>${s.name} - ${s.email}: ${s.msg}</p>).join("");
}
renderSubmissions();