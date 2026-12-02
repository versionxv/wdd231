async function createDisplay(jsonPath = "./data/players.json") {
    
    const container = document.querySelector(".container");
    container.innerHTML = "";

    try {
        const response = await fetch(jsonPath);
        if (!response.ok) throw new Error(`Impossible to load the file: ${response.status}`);
        
        const playerList = await response.json();

        playerList.forEach(player => {
            let card = document.createElement("div");

            let name = document.createElement("h2");
            let pic = document.createElement("img");
            let char = document.createElement("p");
            let state = document.createElement("p");
            let notable = document.createElement("p");

            name.textContent = player.gamerTag;

            char.innerHTML = player.mainChar ? `<strong>MAIN:</strong> ${player.mainChar}` : "";
            state.innerHTML = player.status ? `<strong>Status:</strong> ${player.status}` : "";
            notable.innerHTML = player.feat ? `<strong>Notable Feat:</strong> ${player.feat}` : "";

            pic.src = `images/${player.charIcon}`;
            pic.alt = player.mainChar;

            card.appendChild(name);
            card.appendChild(char);
            card.appendChild(pic);
            card.appendChild(state);
            card.appendChild(notable);

            if (player.clip) {
                let clipBtn = document.createElement("button");
                clipBtn.textContent = "Watch Clip";
                clipBtn.setAttribute("aria-label", `Watch ${player.gamerTag} gameplay clip`);

                clipBtn.addEventListener("click", () => {
                    modalVideo.src = `videos/${player.clip}`;
                    modalVideo.setAttribute("aria-label", player.clipInfo || `${player.gamerTag} gameplay clip`);
                    modal.showModal();
                    modalVideo.play();
                });

                card.appendChild(clipBtn);
            }

            container.appendChild(card);
        });

    } catch (error) {
        console.error("Error while reading:", error);
        container.innerHTML = `<p class="error">Error while loading the member list.</p>`;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    createDisplay();
});

const modal = document.getElementById("video-modal");
const modalVideo = document.getElementById("modal-video");

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.close();
  }
});

modal.addEventListener("close", () => {
  modalVideo.pause();
  modalVideo.src = "";
});