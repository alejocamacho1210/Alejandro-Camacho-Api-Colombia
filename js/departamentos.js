const contenedor = document.getElementById("contenedor");
const loading = document.getElementById("loading");

fetch("https://api-colombia.com/api/v1/Department")
  .then(res => res.json())
  .then(data => {
    loading.style.display = "none";

    data.slice(0, 15).forEach(dep => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <h3>${dep.name}</h3>
        <p><strong>Región:</strong> ${dep.region}</p>
        <p><strong>Población:</strong> ${dep.population}</p>
        <p><strong>Superficie:</strong> ${dep.surface} km²</p>
        <p>${dep.description}</p>
      `;

      contenedor.appendChild(card);
    });
  })
  .catch(() => {
    loading.textContent = "Error al cargar departamentos";
  });