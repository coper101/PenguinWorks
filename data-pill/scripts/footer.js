document.addEventListener("DOMContentLoaded", function () {
    const footerContainer = document.getElementById("footer-container");
    if (!footerContainer || footerContainer.children.length > 0) {
        return;
    }

    fetch("footer.html") // Load footer dynamically
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.text();
        })
        .then(data => {
            document.getElementById("footer-container").innerHTML = data;

            const currentPage = window.location.pathname.split("/").pop(); // Get current page filename

            function replaceWithIcon(selector, iconHTML) {
                const linkElement = document.querySelector(selector);
                if (linkElement) {
                    linkElement.parentElement.innerHTML = iconHTML; // Replace <li> with new content
                }
            }
            const appIconPath = "assets/data-pill-icon.png"

            if (currentPage === "support.html") {
                replaceWithIcon(
                    'a[href="support.html"]',
                    `<li>
                        <a href="index.html">
                            <img src="${appIconPath}" alt="App Icon"">
                        </a>
                    </li>`
                );
            }

            if (currentPage === "help.html") {
                replaceWithIcon(
                    'a[href="help.html"]',
                    `<li>
                        <a href="index.html">
                            <img src="${appIconPath}" alt="App Icon"">
                        </a>
                    </li>`
                );
            }

            if (currentPage === "whats-new.html") {
                replaceWithIcon(
                    'a[href="whats-new.html"]',
                    `<li>
                        <a href="index.html">
                            <img src="${appIconPath}" alt="App Icon"">
                        </a>
                    </li>`
                );
            }
        })
        .catch(error => console.error("Error loading footer:", error));
});
function updateThemeColor() {
    const metaThemeColor = document.querySelector("meta[name='theme-color']");
    if (!metaThemeColor) {
        return;
    }
    const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (isDarkMode) {
        metaThemeColor.setAttribute("content", "#000000"); // Dark mode color
    } else {
        metaThemeColor.setAttribute("content", "#FFFFFF"); // Light mode color
    }
}

// Run on page load
updateThemeColor();

// Listen for system theme changes
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", updateThemeColor);

