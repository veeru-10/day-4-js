const form = document.getElementById("user-details");
if (form) {
  form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  // get selected gender
  const gender = document.querySelector('input[name="gender"]:checked')?.value || "";
  const skills = [];
  document.querySelectorAll('input[type="checkbox"]:checked')
  .forEach(cb => skills.push(cb.value));

  const userData = {
    name,
    email,
    gender,
    skills,
    message
  };
  sessionStorage.setItem("userFormData", JSON.stringify(userData));
  alert("Form data saved to sessionStorage!");
  });
} else {
  console.warn('Form with id "user-details" not found.');
}

//restore data on reload
window.addEventListener("DOMContentLoaded", ()=> {
  const saveData = JSON.parse(sessionStorage.getItem("userFormData"));
  if(!saveData) return;
  document.getElementById("name").value = saveData.name;
  document.getElementById("email").value = saveData.email;
  document.getElementById("message").value = saveData.message;
  if(saveData.gender) {
    document.getElementById(saveData.gender).checked = true;
  }
  document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    if (saveData.skills.includes(cb.value)) {
      cb.checked = true;
    }
  });
})
