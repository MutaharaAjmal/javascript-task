// Export name and age
export const name = "Jesse";
export const age = 40;
{
  /* <script>
    const btnRegister = document.getElementById("registerBtn");
    const btnClear = document.getElementById("clearBtn");
    const warning = document.getElementById("warning");

    // 1. Elements ko ek baar select kar len baar baar query karne se bachen
    const fields = {
      username: document.getElementById("username"),
      email: document.getElementById("email"),
      password: document.getElementById("password"),
    };

    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    btnRegister.onclick = (event) => {
      event.preventDefault();

      // Reset styles before checking again
      warning.innerText = "";
      Object.values(fields).forEach(
        (field) => (field.style.borderColor = "#ccc"),
      );

      // Destructuring values (Day 8 Concept)
      const { username, email, password } = fields;
      const uVal = username.value;
      const eVal = email.value;
      const pVal = password.value;

      // Validation Logic
      if (!uVal || !eVal || !pVal) {
        showError("⚠️ Please enter required fields!");
        return;
      }

      if (!isValidEmail(eVal)) {
        showError("⚠️ Invalid email address!", email);
        return;
      }

      if (pVal.length < 8) {
        showError("⚠️ Password must be at least 8 digits!", password);
        return;
      }

      // Success
      warning.innerText = "Registration successful! 🎉";
      warning.style.color = "green";
    };

    // Helper function to keep code clean
    function showError(msg, element = null) {
      warning.innerText = msg;
      warning.style.color = "red";
      if (element) element.style.borderColor = "red";
    }

    btnClear.onclick = (event) => {
      event.preventDefault();
      Object.values(fields).forEach((f) => {
        f.value = "";
        f.style.borderColor = "#ccc";
      });
      warning.innerText = "";
    };
  </script> */
}
