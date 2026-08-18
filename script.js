const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {

    const updateToggleState = () => {
        const expanded = navMenu.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    };

    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        updateToggleState();
    });

    document.querySelectorAll(".nav-menu a").forEach(link => {

        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            updateToggleState();
        });

    });
}


const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});


if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}