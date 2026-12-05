
// 1. Select navigation elements
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".nav-links a");

// 2. Highlight the active navigation link
navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// 3. Scroll-to-top button
const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.className = "top-button";
topButton.setAttribute("aria-label", "Scroll to top");

document.body.appendChild(topButton);

// Show button when scrolling
window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }

});

// Scroll to top when clicked
topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
