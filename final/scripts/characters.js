async function characterSelect(jsonPath = "./data/characters.json") {
    const buttonContainer = document.querySelector(".button-container");
    const displayContainer = document.querySelector(".container");

    try {
        const response = await fetch(jsonPath);
        if (!response.ok) throw new Error(`Impossible to load the file: ${response.status}`);
        
        const charList = await response.json();

        charList.forEach(character => {
            const btn = document.createElement("button");
            btn.textContent = character.cName;
            
            btn.addEventListener("click", () => {
                renderCharacter(character);
            });

            buttonContainer.appendChild(btn);
        });

        if (charList.length > 0) {
            renderCharacter(charList[0]);
        }

    } catch (error) {
        console.error("Error while reading:", error);
        displayContainer.innerHTML = `<p class="error">Error while loading the character list.</p>`;
    }
}

function renderCharacter(character) {
    const container = document.querySelector(".container");
    container.innerHTML = "";

    let card = document.createElement("div");

    let name = document.createElement("h2");
    let pic = document.createElement("img");
    let player = document.createElement("p");
    let info = document.createElement("p");
    let playS = document.createElement("h4");
    let link = document.createElement("a");

    name.textContent = character.cName;
    player.innerHTML = `<strong>Notable Player:</strong> ${character.notablePlayer}`;
    playS.innerHTML = `<strong>Play Style:</strong> ${character.playStyle}`;
    info.textContent = character.cInfo;

    pic.src = `images/${character.cPic}`;
    pic.alt = `${character.cName} Full Art Portrait`;

    link.href = character.comboVideoLink;
    link.textContent = "Combo Video";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    card.appendChild(name);
    card.appendChild(pic);
    card.appendChild(player);
    card.appendChild(playS);
    card.appendChild(info);
    card.appendChild(link);

    container.appendChild(card);
}

document.addEventListener("DOMContentLoaded", () => {
    characterSelect();
});