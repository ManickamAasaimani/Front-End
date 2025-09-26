function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("error-msg");
  errorMsg.innerHTML = "";

    let errors = [];

    if (name === "" || /\d/.test(name)) {
      errors.push("Please enter a valid name.");
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      errors.push("Please enter a valid email address.");
  }
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordPattern.test(password)) {
      errors.push("Password must be at least 8 characters long and include uppercase, lowercase, and a number.");
  }

    if (errors.length > 0) {
      errorMsg.innerHTML = errors.join("<br>");
      
      return false;
  }
     window.location.href = "index.html"; // Redirect to home
    alert("Form submitted successfully!");
   

    return true;
}