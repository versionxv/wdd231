import { places } from "../data/places.mjs";

const today = new Date();

const currentYear = today.getFullYear();

document.getElementById('currentyear').textContent = currentYear

document.getElementById('lastmodified').textContent = document.lastModified;

const hambutton = document.querySelector('#menu');

const navigation = document.querySelector('.navigation');

hambutton.addEventListener('click', () => {
    navigation.classList.toggle('open');
    hambutton.classList.toggle('open');
});

function createPlaces() {
    const container = document.querySelector(".new-places");
    container.innerHTML = "";

    places.forEach(place => {
        
        let card = document.createElement("div");

        let title = document.createElement("h2");
        let info = document.createElement("p");
        let location = document.createElement("p");
        let pic = document.createElement("img");

        title.textContent = place.name;
        info.textContent = place.description;

        location.textContent = place.address;
        location.classList.add("location")
        
        pic.src = `images/${place.picture}`;
        pic.alt = place.name;

        card.appendChild(title);
        card.appendChild(info);
        card.appendChild(location);
        card.appendChild(pic);

        container.appendChild(card);
    });
}

function displayVisitMessage() {
    const messageElement = document.querySelector("#visit-message");
    const msInDay = 86400000;
    const currentVisit = Date.now();
    const lastVisit = Number(localStorage.getItem("lastVisitDate"));

    if (!lastVisit) {
        
        messageElement.textContent = "Welcome! Let us know if you have any questions.";

    } else {
        const timeDifference = currentVisit - lastVisit;

        if (timeDifference < msInDay) {

            messageElement.textContent = "Back so soon! Awesome!";

        } else {
            
            const daysBetween = Math.floor(timeDifference / msInDay);
            const dayWord = daysBetween === 1 ? "day" : "days";
            messageElement.textContent = `You last visited ${daysBetween} ${dayWord} ago.`;
        }
    }

    localStorage.setItem("lastVisitDate", currentVisit);
}

document.addEventListener("DOMContentLoaded", () => {
    createPlaces();
    displayVisitMessage();
});