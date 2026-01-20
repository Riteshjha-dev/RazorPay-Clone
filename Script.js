// Mobile Menu Toggle
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    // You can implement a sidebar or dropdown here
    alert("Mobile menu clicked! (Implement your drawer here)");
});

// Scroll Header effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = "10px 0";
        navbar.style.backgroundColor = "#fff";
    } else {
        navbar.style.padding = "20px 0";
    }
});
