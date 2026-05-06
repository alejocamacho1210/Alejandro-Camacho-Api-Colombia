const contenedor = document.getElementById("contenedor");
const loading = document.getElementById("loading");

fetch("https://api-colombia.com/api/v1/TypicalDish")
  .then(res => res.json())
  .then(data => {
    loading.style.display = "none";

    // quitamos platos sin imagen válida (como tamal)
    const lista = data
      .filter(p => p.imageUrl && p.imageUrl.startsWith("http"))
      .slice(0, 15);

    lista.forEach(plato => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <h3>${plato.name}</h3>
        <img src="${plato.imageUrl}" alt="${plato.name}">
        <p>${plato.description}</p>
      `;

      contenedor.appendChild(card);
    });
  })
  .catch(() => {
    loading.textContent = "Error al cargar platos";
  });