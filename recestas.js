const contenedorPeliculas = document.getElementById("peliculas");
const buscador = document.getElementById("buscador");
const url = "https://ghibliapi.vercel.app/films";

let listaPeliculas = [];

function mostrarPeliculas(datos) {
  contenedorPeliculas.innerHTML = "";

  if (datos.length === 0) {
    contenedorPeliculas.innerHTML = `
      <p class="mensaje">No se encontraron películas con ese título.</p>
    `;
    return;
  }

  datos.forEach(function (pelicula) {
    contenedorPeliculas.innerHTML += `
      <article class="tarjeta">
        <div class="imagen-contenedor">
          <img src="${pelicula.image}" alt="Póster de ${pelicula.title}">
        </div>

        <div class="contenido-tarjeta">
          <h2>${pelicula.title}</h2>
          <p><strong>Director:</strong> ${pelicula.director}</p>
          <p><strong>Año:</strong> ${pelicula.release_date}</p>
          <p><strong>Puntuación:</strong> ${pelicula.rt_score}</p>
        </div>
      </article>
    `;
  });
}

function cargarPeliculas() {
  fetch(url)
    .then(function (respuesta) {
      if (!respuesta.ok) {
        throw new Error("No se pudo conectar con la API");
      }
      return respuesta.json();
    })
    .then(function (datos) {
      listaPeliculas = datos;
      mostrarPeliculas(listaPeliculas);
    })
    .catch(function (error) {
      contenedorPeliculas.innerHTML = `
        <p class="mensaje error">Error al cargar las películas. Inténtalo de nuevo más tarde.</p>
      `;
      console.error(error);
    });
}

buscador.addEventListener("input", function () {
  const texto = buscador.value.toLowerCase().trim();

  const peliculasFiltradas = listaPeliculas.filter(function (pelicula) {
    return pelicula.title.toLowerCase().includes(texto);
  });

  mostrarPeliculas(peliculasFiltradas);
});

cargarPeliculas();