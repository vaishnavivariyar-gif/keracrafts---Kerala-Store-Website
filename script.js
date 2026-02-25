function toggleMenu() {
    const nav = document.querySelector(".nav-links");
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}

function scrollToSection() {
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
}