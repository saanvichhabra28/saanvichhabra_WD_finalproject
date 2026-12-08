var subjects = {
  junior: ["English", "Hindi", "Mathematics", "Social Science", "Science"],
  senior: ["History", "Political Science", "Psychology", "English"]
};

var cls = document.getElementById("cls");
var wrap = document.getElementById("subjectWrap");
var list = document.getElementById("subjectList");

cls.addEventListener("change", function () {
  list.innerHTML = "";

  if (cls.value === "") { wrap.style.display = "none"; return; }
  var set = (cls.value === "9" || cls.value === "10") ? subjects.junior : subjects.senior;

  for (var i = 0; i < set.length; i++) {
    var l = document.createElement("label");
    l.innerHTML = '<input type="checkbox" name="subject" value="' + set[i] + '"> ' + set[i];
    list.appendChild(l);
  }

  wrap.style.display = "block";
});

document.getElementById("trialForm").addEventListener("submit", function (e) {
  e.preventDefault();

  var err = document.getElementById("error");
  var name = document.getElementById("name").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var chosen = document.querySelectorAll('input[name="subject"]:checked').length;

  err.textContent = "";
  if (name === "") { err.textContent = "Please enter the student’s name."; return; }
  if (!/^[0-9]{10}$/.test(phone)) { err.textContent = "Please enter a valid 10-digit phone number."; return; }
  if (cls.value === "") { err.textContent = "Please select a class."; return; }
  if (chosen === 0) { err.textContent = "Please select at least one subject."; return; }

  document.getElementById("success").style.display = "block";
  
  this.reset();
  wrap.style.display = "none";
  list.innerHTML = "";
});