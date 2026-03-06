// Get elements FIRST
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// =====================
// DARK MODE
// =====================

// Apply saved theme when page loads
if(localStorage.getItem("darkMode") === "enabled"){
    document.body.classList.add("dark");
}

// Toggle theme
if(themeToggle){
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){
            localStorage.setItem("darkMode", "enabled");
        } else {
            localStorage.setItem("darkMode", "disabled");
        }
    });
}

// =====================
// SCROLL ANIMATION
// =====================
const faders = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
    });
},{ threshold: 0.2 });

faders.forEach(fade => observer.observe(fade));

// =====================
// MOBILE MENU
// =====================
if(menuToggle && navLinks){
    menuToggle.addEventListener("click", ()=>{
        navLinks.classList.toggle("active");
    });
}