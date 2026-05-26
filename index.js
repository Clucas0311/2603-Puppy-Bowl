// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/2603-PUPPIES"; // Make sure to change this!

const API = {
  players: BASE + COHORT + "/players",
  teams: BASE + COHORT + "/teams",
};

// state

let players = [];
let teams = [];
let selectedPlayer = null;
let selectedMessage = "Please click a player to see their stats";

// =get all players= fetch

async function getAllPlayers() {
  try {
    const response = await fetch(API.players);
    const result = await response.json();
    return result.data.players;
  } catch (error) {
    console.error("There was an error fetching all players", error);
  }
}

// add & delete player

async function addPlayer(player) {
  try {
    await fetch(API.players, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(player),
    });
    players = await getAllPlayers();
    render();
  } catch (error) {
    console.error("There was an error POSTing player", error);
  }
}

async function deletePlayer(id) {
  try {
    await fetch(`${API.players}/${id}`, {
      method: "DELETE",
    });
    selectedPlayer = null;
    selectedMessage = "This player has been removed from the roster";

    players = await getAllPlayers();
    render();
  } catch (error) {
    console.error("There was an error deleting player", error);
  }
}

async function getTeams() {
  try {
    const response = await fetch(API.teams);
    const result = await response.json();
    return result.data.teams;
  } catch (error) {
    console.error("There was an error fetching all teams", error);
  }
}

// =get individual puppy=

const getIndividualPlayer = async (id) => {
  try {
    const response = await fetch(`${API.players}/${id}`);
    const result = await response.json();

    selectedPlayer = result.data.player;

    render();
  } catch (error) {
    console.error("There was an error GETting individual player", error);
  }
};

// =get team name=
function getTeamName(teamId) {
  const foundTeam = teams.find((team) => team.id === teamId);

  if (!foundTeam) {
    return "Unassigned";
  }
  return foundTeam.name;
}

// components

// new player signup sheet

function NewPlayerForm() {
  const $form = document.createElement("form");

  $form.innerHTML = `
            <label>
                Name
                <input name="name" type="text" required />
            </label>

            <label>
                Breed
                <input name="breed" required />
            </label>

            <label>
                Status
                <select name="status">
                    <option value=""><~Select Player Status~></option>
                    <option value="bench">Bench</option>
                    <option value="field">Field</option>
                </select>
            </label>

            <label>
                Team
                <select name="teamId">
                <option value="">No Team</option>
                </select>
            </label>

            <label>            
                Image Url
                <input name="imageUrl" type="text" required />
            </label>
            
            <button>Add Player</button>
            `;

  const $teamSelect = $form.querySelector('select[name="teamId"]');

  function passTeamThrough(team) {
    const $option = document.createElement("option");

    $option.value = team.id;
    $option.textContent = team.name;

    return $option;
  }

  const $teamChoices = teams.map(passTeamThrough);

  $teamSelect.append(...$teamChoices);

  $form.addEventListener("submit", function (event) {
    event.preventDefault();

    const data = new FormData($form);

    const newPlayer = {
      name: data.get("name"),
      breed: data.get("breed"),
      status: data.get("status"),
      teamId: data.get("teamId"),
      imageUrl: data.get("imageUrl"),
    };

    addPlayer(newPlayer);
  });

  return $form;
}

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
    <h3>${player.name}</h3>
    <p>${player.breed}</p>
    <p>${player.status}</p>
    <p>Team Name: ${getTeamName(player.teamId)}</p>
    <figure>
        <img alt="${player.name}" src="${player.imageUrl}" />
    </figure>
    <p>#${player.id}</p>
    `;
  $card.addEventListener("click", async function () {
    console.log("click");
    await getIndividualPlayer(player.id);
  });

  return $card;
}

function SelectedPlayer() {
  const $section = document.createElement("section");
  $section.classList.add("selected-player");

  if (!selectedPlayer) {
    const $p = document.createElement("p");
    $p.textContent = selectedMessage;
    return $p;
  }

  $section.innerHTML = `
    <h3>${selectedPlayer.name}</h3>
    <p>Breed: ${selectedPlayer.breed}</p>
    <p>Status: ${selectedPlayer.status}</p>
    <p>Team Name: ${getTeamName(selectedPlayer.teamId)}</p>
    <figure>
    <img alt="${selectedPlayer.name}" src ="${selectedPlayer.imageUrl}" />
    </figure>
    <p>ID: #${selectedPlayer.id}</p>
    <button>Delete Player</button>
    `;

  const $delete = $section.querySelector("button");

  $delete.addEventListener("click", async function () {
    await deletePlayer(selectedPlayer.id);
  });

  return $section;
}

function PlayerCollection() {
  const $collection = document.createElement("article");
  $collection.classList.add("players");

  const $players = players.map(RosterCard);

  $collection.replaceChildren(...$players);

  return $collection;
}

// render

function render() {
  const $app = document.querySelector("#app");

  $app.innerHTML = `
    <h1 class="header">The Puppy Bowl</h1>

    <main>
    
    
    <section>
        <h2 class="puppycompetitors">Puppy Competitors</h2>
        <PlayerList></PlayerList>
    </section>  
    
    <section>
        <h2 class="playerstats">Player Stats</h2>
        <SelectedPlayer></SelectedPlayer>
    </section>

    <section>
        <h2 class="addnewplayer">Add a New Player</h2>
        <NewPlayerForm></NewPlayerForm>
    </section>


    </main>
    `;

  $app.querySelector("PlayerList").replaceWith(PlayerList());
  $app.querySelector("SelectedPlayer").replaceWith(SelectedPlayer());
  $app.querySelector("NewPlayerForm").replaceWith(NewPlayerForm());
}

async function init() {
  players = await getAllPlayers();
  teams = await getTeams();
  render();
}
init();
