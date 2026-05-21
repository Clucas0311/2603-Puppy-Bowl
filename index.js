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

function PlayerList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("players");

  const $players = players.map(PlayerListItem);

  $ul.replaceChildren(...$players);

  return $ul;
}
