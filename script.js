const API_KEY = "9b702a6b89b0278738dab62417267c49";
let root = document.getElementById("root");
let img_url_original = "https://image.tmdb.org/t/p/original";
let img_url = "https://image.tmdb.org/t/p/w500";
let timerId = null;
const searchInp = document.getElementById("searchInp");
const loader = document.getElementById("loading");
const genres = `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}`;
const categories = document.getElementById("categories");
const aloneChip = document.getElementById("alone-chip");
const firstBlockTexts = document.getElementById("first-block-texts");
let movies = null;



function getAllMovies() {
  if (searchInp.value === "") {
    printPopularMovies();
    const categoriesChip = document.querySelectorAll(".categories-chip");
    categoriesChip.forEach((e) => {
      e.style.color = "white";
      e.style.background = "#0c0b35";
    });
    return;
  } else {

    fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchInp.value}`)
      .then((r) => r.json())
      .then(r => {
        printMovies(r.results);
        const categoriesChip = document.querySelectorAll(".categories-chip");
        categoriesChip.forEach((e) => {
          e.style.color = "white";
          e.style.background = "#0c0b35";
        });
      });
  }
};


function printGenres(arr) {
  arr.forEach((e) => {
    categories.innerHTML +=
      `
    <span onclick="changeColor(this)" class="categories-chip" data-id="${e.id}">${e.name}</span>
    `
  })
}



fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}`)
  .then((r) => r.json())
  .then((r) => {
    printGenres(r.genres);
    const categoriesChip = document.querySelectorAll(".categories-chip");
    categoriesChip.forEach((e) => {

      e.addEventListener("click", () => {
        let thatMovies = movies.filter((el) => el.genre_ids.includes(Number(e.dataset.id)));
        printMovies(thatMovies);
      });
    });
  })


function printMovies(arr) {
  root.innerHTML = "";
  arr.forEach((e) => {
    root.innerHTML +=
      `
      <div data-aos="fade-right" class="card">
       <a href="single.html?id=${e.id}" class="card-a">
          <div class="card-image">
            <img src="${img_url + e.poster_path}" alt="">
          </div>  
          <h2>${e.title}</h2>
       </a>
      </div> 
       `;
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

const savedInputValue = localStorage.getItem("inputValue");
if (savedInputValue && savedInputValue !== " ") {
    searchInp.value = savedInputValue;
    loader.style.display = "flex";
    searchInp.style.zIndex = "300";
    firstBlockTexts.style.zIndex = "300";
    fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchInp.value}`)
      .then((r) => r.json())
      .then(r => {
        movies = r.results;
        printMovies(r.results);
        loader.style.display = "none";
        searchInp.style.zIndex = "10";
        firstBlockTexts.style.zIndex = "10";
      });
} else {
  printPopularMovies();
}

searchInp.addEventListener('input', () => {
  localStorage.setItem("inputValue", searchInp.value);
  loader.style.display = "flex";
  searchInp.style.zIndex = "300";
  firstBlockTexts.style.zIndex = "300";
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
        searchInp.style.zIndex = "10";
        firstBlockTexts.style.zIndex = "10";
      });
  }, 1000)
})



function changeColor(btn) {
  const categoriesChip = document.querySelectorAll(".categories-chip");
  categoriesChip.forEach((e) => {
    e.style.color = "white";
    e.style.background = "#0c0b35";
  });
  btn.style.color = "white";
  btn.style.background = "#373680";
}