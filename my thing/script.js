console.log("Script loaded successfully!");
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM fully loaded and parsed");
  const app = document.getElementById("app");
  if (app) {
    const status = document.createElement("p");
    status.textContent = "JavaScript is also working!";
    status.style.color = "green";
    status.style.fontWeight = "bold";
    app.appendChild(status);
  }
});
