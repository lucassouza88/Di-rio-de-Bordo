const form = document.getElementById("entryForm");
const list = document.getElementById("entriesList");
const installBtn = document.getElementById("installBtn");

let entries = JSON.parse(localStorage.getItem("entries")) || [];

// Renderizar entradas
function renderEntries() {
  list.innerHTML = "";
  entries.forEach((entry, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${entry.title}</strong><br>
      <small>${entry.date}</small>
      <p>${entry.description}</p>
      <button onclick="removeEntry(${index})">Excluir</button>
    `;
    list.appendChild(li);
  });
}

// Adicionar entrada
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const entry = {
    title: title.value,
    description: description.value,
    date: date.value
  };

  entries.push(entry);
  localStorage.setItem("entries", JSON.stringify(entries));

  form.reset();
  renderEntries();
});

// Remover entrada
function removeEntry(index) {
  entries.splice(index, 1);
  localStorage.setItem("entries", JSON.stringify(entries));
  renderEntries();
}

// Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}

// Instalação PWA
let deferredPrompt;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});

installBtn.addEventListener("click", () => {
  deferredPrompt.prompt();
  deferredPrompt.userChoice.then(() => {
    installBtn.hidden = true;
  });
});

renderEntries();
