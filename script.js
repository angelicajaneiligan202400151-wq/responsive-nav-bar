
let isMenuOpen = false;
let activeLink = null;


const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks"); 
const links = document.querySelectorAll(".nav-link"); 
const notification = document.getElementById("notification");
const navbarContainer = document.getElementById("navbarContainer");
const sidebar = document.getElementById("sidebar");
const closeBtn = document.getElementById("closeBtn");

hamburger.addEventListener("click", () => {
    isMenuOpen = !isMenuOpen;
    sidebar.classList.toggle("open"); 
});

closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("open");
    isMenuOpen = false;
});


links.forEach(link => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

 
        if (activeLink) activeLink.classList.remove("active");

   
        link.classList.add("active");
        activeLink = link;

        notification.textContent = "Loading page...";
        setTimeout(() => {
            notification.textContent = "Page Loaded!";
        }, 2000);


        if (isMenuOpen) {
            sidebar.classList.remove("open");
            isMenuOpen = false;
        }

        console.log("Nav link clicked");
    });
});

navbarContainer.addEventListener("click", () => {
    console.log("Navbar container clicked");
});