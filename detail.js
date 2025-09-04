javascript
const apiKey = '7bffed716d50c95ed1c4790cfab4866a';
const movieDetail = document.getElementById('movie-detail');
const urlParams = new URLSearchParams(window.location.search);
const movieId = urlParams.get('id');

async function fetchMovieDetail() {
    const response = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}`);
    const movie = await response.json();
    displayMovieDetail(movie);
}

function displayMovieDetail(movie) {
    movieDetail.innerHTML = `
        <h2>${movie.title}</h2>
        <div class="movie-info">
            <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
            <p>${movie.overview}</p>
            <button onclick="playMovie('${movieId}')">Play</button>
        </div>
    `;
}

function playMovie(id) {
    const iframeUrl = `https://player.autoembed.cc/embed/movie/${id}`;
    window.location.href = `player.html?videoUrl=${iframeUrl}`;
}

fetchMovieDetail();
