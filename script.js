// script.js

// RESERVATION FORM
const reservationForm = document.getElementById("reservationForm");

reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Table Reserved Successfully!");

    reservationForm.reset();
});


// CONTACT FORM
const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Message Sent Successfully!");

    contactForm.reset();
});