document.addEventListener("DOMContentLoaded", function() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supportsMouse = window.matchMedia("(pointer: fine)").matches;
    if (prefersReducedMotion || !supportsMouse) return;
    let lastTime = 0;
    document.addEventListener("mousemove", function(event) {
        const now = Date.now();
        if (now - lastTime < 30) return;
        lastTime = now;
        const particle = document.createElement("span");
        particle.className = "cursor-particle";
        particle.style.left = event.clientX + "px";
        particle.style.top = event.clientY + "px";
        document.body.appendChild(particle);
        setTimeout(function() {
            particle.remove();
        }, 700);
    });
});

document.addEventListener("DOMContentLoaded", function() {
    const currentPage = window.location.pathname.split("/").pop();
    const navigationLinks = document.querySelectorAll("nav a");
    navigationLinks.forEach(function(link) {
        const linkPage = link.getAttribute("href");
        if (linkPage === currentPage) {
            link.setAttribute("aria-current", "page");
        }
    });
});