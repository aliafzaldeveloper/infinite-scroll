const blogArea = document.getElementById("blogArea");
const searchBox = document.getElementById("searchBox");
const loading = document.getElementById("loading");

let currentPage = 1;
let postsPerPage = 10;

// Fetch data from API
async function fetchPosts() {
    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${currentPage}&_limit=${postsPerPage}`
    );
    return response.json();
}

// Create and display posts
async function displayPosts() {
    const posts = await fetchPosts();

    posts.forEach(item => {
        const card = document.createElement("div");
        card.className = "blog-card";

        card.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.body}</p>
        `;

        blogArea.appendChild(card);
    });
}

// Show loading animation
function showLoading() {
    loading.style.display = "flex";

    setTimeout(() => {
        loading.style.display = "none";
        currentPage++;
        displayPosts();
    }, 800);
}

// Filter posts
searchBox.addEventListener("input", () => {
    const keyword = searchBox.value.toLowerCase();
    const cards = document.querySelectorAll(".blog-card");

    cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        card.style.display = text.includes(keyword) ? "block" : "none";
    });
});

// Infinite scroll logic
window.addEventListener("scroll", () => {
    const scrollPosition = window.innerHeight + window.scrollY;
    const pageHeight = document.body.offsetHeight;

    if (scrollPosition >= pageHeight - 50) {
        showLoading();
    }
});

// Initial load
displayPosts();
