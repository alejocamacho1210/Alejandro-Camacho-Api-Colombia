const contenedor = document.getElementById("contenedor");
const loading = document.getElementById("loading");

fetch("https://api-colombia.com/api/v1/President")
  .then(res => res.json())
  .then(data => {
    loading.style.display = "none";

    data.slice(0, 15).forEach(pres => {
      const card = document.createElement("div");
      card.classList.add("card");

      const imagen = pres.image && pres.image.startsWith("http")
        ? pres.image
        : "https://via.placeholder.com/300";

      card.innerHTML = `
        <h3>${pres.name}</h3>
        <img src="${imagen}" alt="${pres.name}">
        <p>${pres.startPeriodDate || ""} - ${pres.endPeriodDate || ""}</p>
      `;

      contenedor.appendChild(card);
    });
  })
  .catch(() => {
    loading.textContent = "Error al cargar presidentes";
  });

