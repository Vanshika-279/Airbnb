const darkModeToggle = document.querySelector("#dark-mode-toggle");

// Check saved dark mode preference
if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
}

// Toggle dark mode
darkModeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("darkMode", "enabled");

        darkModeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {
        localStorage.setItem("darkMode", "disabled");

        darkModeToggle.innerHTML =
            '<i class="fa-solid fa-moon"></i>';
    }

});