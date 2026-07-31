const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");
const API_KEY = "9b702a6b89b0278738dab62417267c49";
let root = document.getElementById('root');
let img_url = "https://image.tmdb.org/t/p/w500";
let img_url_original = "https://image.tmdb.org/t/p/original";
const searchBtn = document.getElementById("search-button");
const creditsURL = `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${API_KEY}`;
const credits = document.getElementById("credits");
const videosURL = `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}`;
const videos = document.getElementById("videos");
const popup = document.getElementById("popup");
const videoName = document.getElementById("video-name");
const title = document.getElementById("title");
const goBack = document.getElementById("go-back");

goBack.addEventListener("click", () => { 
    location.href = "index.html";
});


fetch(` https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}`)

    .then(res => res.json())
    .then(res => {
        title.innerText = `${res.title}`;
        root.innerHTML = `
        <div class="single-page">
            <img class="backdrop-path" src="${img_url_original + res.backdrop_path}" alt=" image" />
            <div class="path">
                <img class="poster-path" src="${img_url + res.poster_path}" alt="${res.title}" alt=" " />
            </div>
            <div class="single-text">
                <h1>${res.title}: ${res.release_date.slice(0, 4)}</h1>
                <p>${res.overview}</p>
            </div>
        </div>
    `;

    });


fetch(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${API_KEY}`)
    .then((r) => r.json())
    .then((r) => {
        printCredits(r.cast);
    })


function printCredits(arr) {
    credits.innerHTML = "";
    arr.slice(0, 10).forEach((e) => {

        credits.innerHTML +=
            ` 
            <div class="credits-card">
                <img src="${e.profile_path? img_url + e.profile_path : 'images/avatar.avif'}" alt="" />
                <p>${e.name}</p>
            </div>
        `
    });
}



fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}`)
    .then((r) => r.json())
    .then((r) => {
        printVideos(r.results);
        const youtubeLogo = document.querySelectorAll(".youtube-logo");
        
        youtubeLogo.forEach((e) => {
            e.addEventListener("click", () => {
                popup.style.display = "flex";
                videoName.src = `https://www.youtube.com/embed/${e.dataset.key}`;
            });
        });
    });


function printVideos(arr) {
    videos.innerHTML = "";
    arr.forEach((e) => {

        videos.innerHTML +=
        ` 
        <div class="video-img">
        <img class="video-card" src="https://img.youtube.com/vi/${e.key}/hqdefault.jpg" onclick="openVideo('${e.key}')">
        
        <ion-icon data-key="${e.key}" class="youtube-logo" name="logo-youtube"></ion-icon>
        </div>
        `
    });

}


function openVideo(keyOfThat) {
    popup.style.display = "flex";
    videoName.src = `https://www.youtube.com/embed/${keyOfThat}`;
}

popup.addEventListener("click", () => {
    popup.style.display = "none";
    videoName.src = "";
});