async function createSpot(jsonPath = "./data/characters.json") {
    
    const container = document.querySelector(".container");
    container.innerHTML = "";

    try {
        const response = await fetch(jsonPath);
        if (!response.ok) throw new Error(`Impossible to load the file: ${response.status}`);
        
        const dataList = await response.json();

        const randomIndex = Math.floor(Math.random() * dataList.length);
        const randomCharacter = dataList[randomIndex];

        let card = document.createElement("div");

        let title = document.createElement("h2");
        let fullArt = document.createElement("img");
        let desc = document.createElement("p");
        let movie = document.createElement("video");

        title.textContent = randomCharacter.cName;
        desc.textContent = randomCharacter.cInfo;

        fullArt.src = `images/${randomCharacter.cPic}`;
        fullArt.alt = `${randomCharacter.cPic} Full Art Portrait`;

        movie.src = `videos/${randomCharacter.clip}`;
        movie.controls = true;

        card.appendChild(title);
        card.appendChild(fullArt);
        card.appendChild(desc);
        card.appendChild(movie);

        container.appendChild(card);  

    } catch (error) {
        console.error("Error while reading:", error);
        container.innerHTML = `<p class="error">Error while loading the list.</p>`;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    createSpot();
});