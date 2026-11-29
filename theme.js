const box = document.getElementById("dark");
box.checked = localStorage.getItem("dark") === "1";
document.body.classList.toggle("dark", box.checked);
box.onchange = () => {
  document.body.classList.toggle("dark", box.checked);
  localStorage.setItem("dark", box.checked ? "1" : "0");
};
