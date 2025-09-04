javascript
const apiKey = '7bffed716d50c95ed1c4790cfab4866a';
const movieList = document.getElementById('movies');
const categoriesSlider = document.getElementById('categories-slider');

// Function to fetch categories
async function fetchCategories() {
    const response = await fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}`);
    const data = await response.json();
    displayCategories(data.genres);
}

// Function to fetch trending movies
async function fetchMovies() {
    const response = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`);
    const data = await response.json();
    displayMovies(data.results);
}

// Function to display categories in a slider
function displayCategories(categories) {
    categories.forEach(category => {
        const div = document.createElement('div');
        div.className = 'category-card';
        div.innerHTML = `<h3>${category.name}</h3>`;
        categoriesSlider.appendChild(div);
    });
}

// Function to display movies
function displayMovies(movies) {
    movies.forEach(movie => {
        const div = document.createElement('div');
        div.className = 'movie-card';
        div.innerHTML = `
            <h3><a href="detail.html?id=${movie.id}">${movie.title}</a></h3>
            <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
        `;
        movieList.appendChild(div);
    });
}

// Event listeners
document.getElementById('search-btn').addEventListener('click', () => {
    const searchQuery = document.getElementById('search').value;
    // Implement search logic here
});

fetchCategories();
fetchMovies();
