function showToast(message, type = "success") {
  // Solo un toast a la vez
  const anterior = document.querySelector(".toast");
  if (anterior) anterior.remove();

  const toast = document.createElement("div");
  toast.className = "toast " + type;
  toast.setAttribute("role", "status");
  toast.textContent = message;

  document.body.appendChild(toast);
  setTimeout(function () {
    toast.remove();
  }, 3500);
}