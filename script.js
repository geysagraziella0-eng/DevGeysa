function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element, index) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            setTimeout(() => {
                element.classList.add("active");
            }, index * 100);
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

function openProject(link) {
    window.open(link, "_blank");
}

function scrollToProjects() {
    document.getElementById("projetos").scrollIntoView({
        behavior: "smooth"
    });
}