// ===============================
// TESTIMONIALS SECTION
// ===============================

const testimonials = [
    {
        name: "Jack Mayer",
        text: `"The Courses Were Of Exceptional Quality And Cutting-Edge.
               You Won't Find These Courses Just Anywhere."`,
        image: "images/backgrounds/testimonial.jpg"
    },
    {
        name: "Sarah Lee",
        text: `"Learning on Synapse completely transformed my career.
               The flexibility is unmatched."`,
        image: "images/backgrounds/testimonial2.jpg"
    },
    {
        name: "Michael Brown",
        text: `"Top-quality instructors and easy-to-follow lessons.
               Highly recommended!"`,
        image: "images/backgrounds/testimonial3.png"
    }
];

let testimonialIndex = 0;

document.addEventListener("DOMContentLoaded", function () {

    // ===============================
    // SAFE TESTIMONIAL LOGIC
    // ===============================

    const rightArrow = document.querySelector(".arrow.right");
    const leftArrow = document.querySelector(".arrow.left");

    if (rightArrow && leftArrow) {

        const nameEl = document.querySelector(".testimonial-name");
        const textEl = document.querySelector(".testimonial-text");
        const imgEl = document.querySelector(".testimonial-img");

        function updateTestimonial() {
            nameEl.textContent = testimonials[testimonialIndex].name;
            textEl.textContent = testimonials[testimonialIndex].text;
            imgEl.src = testimonials[testimonialIndex].image;
        }

        rightArrow.addEventListener("click", () => {
            testimonialIndex = (testimonialIndex + 1) % testimonials.length;
            updateTestimonial();
        });

        leftArrow.addEventListener("click", () => {
            testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
            updateTestimonial();
        });

        updateTestimonial();
    }

    // ===============================
    // COURSE FILTERING + PAGINATION
    // ===============================

    const searchInput = document.getElementById("courseSearch");
    if (!searchInput) return; // Only run on courses page

    const cards = document.querySelectorAll(".course-card");
    const categoryFilter = document.getElementById("categoryFilter");
    const difficultyFilter = document.getElementById("difficultyFilter");
    const priceFilter = document.getElementById("priceFilter");

    const prevBtn = document.getElementById("prevPage");
    const nextBtn = document.getElementById("nextPage");
    const pageInfo = document.getElementById("pageInfo");

    let currentPage = 1;
    const cardsPerPage = 4;
    let filteredCards = [...cards];

    function filterCourses() {
        const searchValue = searchInput.value.toLowerCase();
        const categoryValue = categoryFilter.value;
        const difficultyValue = difficultyFilter.value;
        const priceValue = priceFilter.value;

        filteredCards = [...cards].filter(card => {
            const title = card.querySelector("h3").textContent.toLowerCase();
            const category = card.dataset.category;
            const difficulty = card.dataset.difficulty;
            const price = card.dataset.price;

            return (
                title.includes(searchValue) &&
                (categoryValue === "all" || category === categoryValue) &&
                (difficultyValue === "all" || difficulty === difficultyValue) &&
                (priceValue === "all" || price === priceValue)
            );
        });

        currentPage = 1;
        paginate();
    }

    function paginate() {
        const totalPages = Math.ceil(filteredCards.length / cardsPerPage) || 1;

        if (currentPage > totalPages) currentPage = totalPages;

        // Hide the card's link too, so hidden cards leave no empty links behind
        const holder = card => card.closest("a") || card;

        // Hide all cards first
        cards.forEach(card => holder(card).style.display = "none");

        // Show only current page cards
        filteredCards
            .slice((currentPage - 1) * cardsPerPage, currentPage * cardsPerPage)
            .forEach(card => holder(card).style.display = "");

        const grid = document.querySelector(".course-grid");
        if (grid) grid.classList.remove("is-loading");

        pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;

        // Disable buttons when needed
        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;
    }

    // Event listeners
    searchInput.addEventListener("input", filterCourses);
    categoryFilter.addEventListener("change", filterCourses);
    difficultyFilter.addEventListener("change", filterCourses);
    priceFilter.addEventListener("change", filterCourses);

    nextBtn.addEventListener("click", () => {
        currentPage++;
        paginate();
    });

    prevBtn.addEventListener("click", () => {
        currentPage--;
        paginate();
    });

    // ===============================
// GET SEARCH FROM URL
// ===============================

const urlParams = new URLSearchParams(window.location.search);
const searchQuery = urlParams.get("search");

if (searchQuery) {
    searchInput.value = searchQuery;
}
    // Initialize
    filterCourses();

    // ===============================
    // COURSE CARD CLICK TO DETAIL
    // ===============================

    cards.forEach(card => {
        const courseId = card.dataset.id; // must exist
        if (!courseId) return; // skip if no id

        // Cards already wrapped in a link work with the keyboard as they are
        if (card.closest("a")) return;

        const openCourse = () => {
            window.location.href = `course-detail.html?id=${courseId}`;
        };

        // Make the card usable with the keyboard as well as the mouse
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "link");
        card.addEventListener("click", openCourse);
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openCourse();
            }
        });
    });
});

// ===============================
// HEADER SEARCH (only on pages that have the search form)
// ===============================

const searchForm = document.getElementById("searchForm");

if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const query = document.getElementById("search").value.trim();

        if (query !== "") {
            window.location.href = `courses.html?search=${encodeURIComponent(query)}`;
        }
    });
}