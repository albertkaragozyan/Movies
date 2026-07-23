const API_KEY = "9b702a6b89b0278738dab62417267c49";
let root = document.getElementById("root");
let img_url_original = "https://image.tmdb.org/t/p/original";
let img_url = "https://image.tmdb.org/t/p/w500";
let timerId = null;
const searchBtn = document.getElementById("search-button");
const loader = document.getElementById("loading");
const genres = `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}`;
const categories = document.getElementById("categories");
let movies = null;



function printGenres(arr) {
  categories.innerHTML = "";
  arr.forEach((e) => {
    categories.innerHTML +=
      `
      <span class="categories-chip" data-id="${e.id}">${e.name}</span>
      `
  })
}
fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}`)
  .then((r) => r.json())
  .then((r) => {
    printGenres(r.genres);
    const categoriesChip = document.querySelectorAll(".categories-chip");
    loader.style.display = "flex";
    categoriesChip.forEach((e) => {

      e.addEventListener("click", () => {
        let thatMovies = movies.filter((el) => el.genre_ids.includes(Number(e.dataset.id)));
        printMovies(thatMovies);
        loader.style.display = "none";
      });
    });
  })


function printMovies(arr) {
  root.innerHTML = "";
  arr.forEach((e) => {
    root.innerHTML +=
      `<a href="single.html?id=${e.id}" class="card">
          <img src="${img_url + e.poster_path}" alt="">
          <h2>${e.title}</h2>
       </a>`;
  });
}

function printPopularMovies() {

  loader.style.display = "flex";

  fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`)
    .then((res) => res.json())
    .then((res) => {
      movies = res.results;
      printMovies(res.results);
      loader.style.display = "none";

    });

}

printPopularMovies();

searchInp.addEventListener('input', () => {
  loader.style.display = "flex";

  clearTimeout(timerId)
  timerId = setTimeout(() => {
    if (searchInp.value === "") {
      printPopularMovies();
      return;
    }
    fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchInp.value}`)
      .then((r) => r.json())
      .then(r => {
        movies = r.results;
        printMovies(r.results);
        loader.style.display = "none";

      })
  }, 1000)
})
