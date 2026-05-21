// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/2603-PUPPIES"; // Make sure to change this!

const API = {
  players: BASE + COHORT + "/players",
  teams: BASE + COHORT + "/teams",
};

// state

let players = [];
let selectedPlayer = null;

// =get all players=

async function getAllPlayers() {
  try {
    const response = await fetch(API.players);
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error("There was an error fetching all players", error);
  }
}

// =get individual puppy=

const getIndividualPlayer = async (id) => {
  try {
    const response = await fetch(`${API.players}/${id}`);
    const result = await response.json();

    selectedPlayer = result.data;

    render();
  } catch (error) {
    console.error("There was an error GETting individual player", error);
  }
};

// components

function PlayerListItem(player) {
  const $li = document.createElement("li");
  $li.innerHTML = `<a href="#selected">${player.name}</a>`;

  $li.addEventListener("click", async function () {
    await getIndividualPlayer(player.id);
  });

  console.log(player);

  return $li;
}

function PlayerList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("players");

  const $players = players.map(PlayerListItem);

  $ul.replaceChildren(...$players);

  return $ul;
}

function RosterCard(player) {
  const $card = document.createElement("article");
  $card.classList.add("player");

  $card.innerHTML = `
    <h2>${player.name}</h2>
        
    <p>${player.breed}</p>
    <p>${player.status}</p>
    
    <figure>
        <img alt="${player.name}" src="${player.imageUrl}" />
    </figure>
        
    <p>#${player.teamId}</p>
    `;
  $card.addEventListener("click", async function () {
    console.log("click");
    await getIndividualPlayer(player.id);
  });

  return $card;
}

function SelectedPlayer() {
  if (!selectedPlayer) {
    const $p = document.createElement("p");
    $p.textContent = "Please click a player to view their stats";
    return $pl;
  }

  const $section = document.createElement("section");
  $section.classList.add("selected-player");

  $section.innerHTML = `
    <h3>${selectedPlayer.name}<h3>
    <h4>${selectedPlayer.breed}</h4>
    <p>${selectedPlayer.status}</p>
    <figure>
    <img alt="${selectedPlayer.name}" src ="${selectedPlayer.imageUrl}" />
    </figure>
    <p>#${selectedPlayer.teamId}</p>
    `;

  return $section;
}
