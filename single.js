const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");
const API_KEY = "9b702a6b89b0278738dab62417267c49";
let root = document.getElementById('root');
let img_url = "https://image.tmdb.org/t/p/w500";
let img_url_original = "https://image.tmdb.org/t/p/original";
const searchBtn = document.getElementById("search-button");
const loader = document.getElementById("loading");




loader.style.display = "flex";
fetch(` https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}`)

    .then(res => res.json())
    .then(res => {
        root.innerHTML = `
        <div class="single-page">
            <img class="backdrop-path" src="${img_url_original + res.backdrop_path}" alt=""/>
            <div class="path">
                <img class="poster-path" src="${img_url + res.poster_path}" alt="${res.title}"/>
            </div>
            <div class="single-text">
                <h1>${res.title}: ${res.release_date.slice(0, 4)}</h1>
                <p>${res.overview}</p>
            </div>
        </div>
    `;
      loader.style.display = "none";

    });