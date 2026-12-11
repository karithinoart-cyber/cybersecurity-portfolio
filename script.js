
// ==================================================
// 1. TYPING ANIMATION
// ==================================================

// Different professional titles displayed on the homepage
const roles = [
    "Cybersecurity Enthusiast",
    "ECE Student",
    "Linux Learner",
    "Networking Enthusiast"
];

// Keeps track of the current role and character
let roleIndex = 0;
let characterIndex = 0;


// Function responsible for typing animation
function typeEffect() {

    // Find the HTML element where text will appear
    const element = document.getElementById("typing-text");

    // Stop if the element does not exist
    if (!element) return;

    // Check whether all characters of the current role are typed
    if (characterIndex < roles[roleIndex].length) {

        // Add the next character to the webpage
        element.textContent += roles[roleIndex].charAt(characterIndex);

        // Move to the next character
        characterIndex++;

        // Wait 100 milliseconds before typing the next character
        setTimeout(typeEffect, 100);

    } else {

        // Wait 1.5 seconds after completing the current role
        setTimeout(() => {

            // Clear the displayed text
            element.textContent = "";

            // Reset character position
            characterIndex = 0;

            // Move to the next role
            // Return to the first role after the last one
            roleIndex = (roleIndex + 1) % roles.length;

            // Start typing the next role
            typeEffect();

        }, 1500);
    }
}

// Start the typing animation
typeEffect();


// ==================================================
// 2. DARK / LIGHT MODE
// ==================================================

// Get the theme toggle button from HTML
const themeButton = document.getElementById("theme-toggle");


// Load previously saved theme from browser storage
const savedTheme = localStorage.getItem("portfolio-theme");

// If the saved theme is light, activate light mode
if (savedTheme === "light") {

    document.body.classList.add("light-mode");

    // Update button text
    themeButton.textContent = "🌙 Dark Mode";
}


// Change and save theme when the button is clicked
themeButton.addEventListener("click", function () {

    // Add or remove the light-mode CSS class
    document.body.classList.toggle("light-mode");

    // Check whether light mode is currently active
    if (document.body.classList.contains("light-mode")) {

        // Save light mode preference in browser storage
        localStorage.setItem("portfolio-theme", "light");

        // Show Dark Mode option on the button
        themeButton.textContent = "🌙 Dark Mode";

    } else {

        // Save dark mode preference in browser storage
        localStorage.setItem("portfolio-theme", "dark");

        // Show Light Mode option on the button
        themeButton.textContent = "☀️ Light Mode";
    }

});


// ==================================================
// 3. MOBILE NAVIGATION MENU
// ==================================================

// Get the mobile menu button and navigation element
const menuButton = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");


// Open or close the navigation menu when clicked
menuButton.addEventListener("click", function () {

    // Toggle the active class to show or hide the menu
    mainNav.classList.toggle("active");

    // Check whether the menu is open
    const isOpen = mainNav.classList.contains("active");

    // Change button icon depending on menu state
    menuButton.textContent = isOpen ? "✕" : "☰";

    // Update accessibility information
    menuButton.setAttribute("aria-expanded", isOpen);

    // Update the button's accessible label
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close the mobile menu after clicking a navigation link
mainNav.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        // Remove active class to close the menu
        mainNav.classList.remove("active");

        // Reset menu button icon
        menuButton.textContent = "☰";

        // Update accessibility information
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");

    });

});


// ==================================================
// 4. CONTACT FORM
// ==================================================

// Get the contact form and status message elements
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");


// Handle form submission
contactForm.addEventListener("submit", function(event) {

    // Prevent the browser's default form submission
    event.preventDefault();


    // Get visitor information from the HTML form
    const name = document.getElementById("visitor-name").value.trim();
    const email = document.getElementById("visitor-email").value.trim();
    const message = document.getElementById("visitor-message").value.trim();


    // Check whether the required form fields are valid
    if (!contactForm.checkValidity()) {

        // Display the browser's validation message
        contactForm.reportValidity();

        return;
    }


    // Check that no field is empty
    if (!name || !email || !message) {

        formStatus.textContent = "Please fill in all fields.";

        return;
    }


    // Prepare the email subject
    // encodeURIComponent makes text safe for a URL
    const subject = encodeURIComponent("Portfolio Contact Message");


    // Prepare the email body with visitor information
    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );


    // Create a mailto link addressed to your email
    const mailtoLink =
        "mailto:karithinoart@gmail.com?subject=" +
        subject + "&body=" + body;


    // Display a status message
    formStatus.textContent =
        "Opening your email application...";


    // Open the visitor's default email application
    window.location.href = mailtoLink;

});
