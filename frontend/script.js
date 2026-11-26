const patientForm = document.getElementById("patientForm");
const message = document.getElementById("message");

patientForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  // Get values from the form
  const patientData = {
    first_name: document.getElementById("first_name").value.trim(),
    last_name: document.getElementById("last_name").value.trim(),
    age: Number(document.getElementById("age").value),
    gender: document.getElementById("gender").value,
    email: document.getElementById("email").value.trim(),
    city: document.getElementById("city").value.trim(),
    country: document.getElementById("country").value.trim(),
  };

  // Show submitting message
  message.textContent = "Submitting patient details...";
  message.style.color = "blue";

  try {
    // Send data to backend
    const response = await fetch("/api/patients", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(patientData),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to register patient.");
    }

    message.textContent = "Patient registered successfully!";
    message.style.color = "green";

    // Clear form after successful registration
    patientForm.reset();
  } catch (error) {
    message.textContent = error.message;
    message.style.color = "red";

    console.error("Registration error:", error);
  }
});
