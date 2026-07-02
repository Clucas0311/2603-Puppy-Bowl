// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/2603-caleb"; // Make sure to change this!
const API = BASE + COHORT;

let allPlayers = [];
let allTeams = [];
let selectedPlayer = null;

// API functions
async function fetchAllPlayers() {
  try {
    const response = await fetch(`${API}/players`);
    const data = await response.json();
    allPlayers = data.data.players;
  } catch (error) {
    console.error("Error fetching players:", error);
  }
}

async function fetchAllTeams() {
  try {
    const response = await fetch(`${API}/teams`);
    const data = await response.json();
    allTeams = data.data.teams;
  } catch (error) {
    console.error("Error fetching player:", error);
  }
}

async function fetchSinglePlayer(playerId) {
  try {
    const response = await fetch(`${API}/players/${playerId}`);
    const data = await response.json();
    selectedPlayer = data.data.player;
  } catch (error) {
    console.error("Error fetching player:", error);
  }
}

async function addPlayer(playerData) {
  try {
    const response = await fetch(`${API}/players`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(playerData),
    });
    const data = await response.json();
    return data.data.newPlayer;
  } catch (error) {
    console.error("Error adding player:", error);
  }
}

async function removePlayer(playerId) {
  try {
    await fetch(`${API}/players/${playerId}`, {
      method: "DELETE",
    });
  } catch (error) {
    console.error("Error removing player:", error);
  }
}

// Components
function PlayerCard(player) {
  const $li = document.createElement("li");
  $li.classList.add("player-card");
  if (selectedPlayer && selectedPlayer.id === player.id) {
    $li.classList.add("selected");
  }
  $li.innerHTML = `
    <img src="${player.imageUrl}" alt="${player.name}" />
    <span>${player.name}</span>`;
  $li.addEventListener("click", async () => {
    await fetchSinglePlayer(player.id);
    render();
  });
  return $li;
}

function PlayerList() {
  const $section = document.createElement("section");
  $section.classList.add("player-list");

  const $h2 = document.createElement("h2");
  $h2.textContent = "Roster";

  const $ul = document.createElement("ul");
  const $players = allPlayers.map(PlayerCard);
  $ul.replaceChildren(...$players);

  $section.append($h2, $ul);
  return $section;
}

function PlayerDetail() {
  const $section = document.createElement("section");
  $section.classList.add("player-detail");
  if (!selectedPlayer) {
    $section.innerHTML = `<p>Select a player to see more details!</p>`;
    return $section;
  }

  let teamName;

  if (selectedPlayer.team) {
    teamName = selectedPlayer.team.name;
  } else {
    teamName = "Unassigned";
  }
  $section.innerHTML = `
    <img src="${selectedPlayer.imageUrl}" alt="${selectedPlayer.name}" />
    <p><strong>Name</strong> ${selectedPlayer.name}</p>
    <p><strong>ID</strong> ${selectedPlayer.id}</p>
    <p><strong>Breed</strong> ${selectedPlayer.breed}</p>
    <p><strong>Team</strong> ${teamName}</p>
    <p><strong>Status</strong> ${selectedPlayer.status}</p>
    <button class="remove-btn">Remove from roster</button>
  `;
  $section.querySelector(".remove-btn").addEventListener("click", async () => {
    await removePlayer(selectedPlayer.id);
    selectedPlayer = null;
    await fetchAllPlayers();
    render();
  });
  return $section;
}

function NewPlayerForm() {
  const $form = document.createElement("form");
  $form.classList.add("new-player-form");

  $form.innerHTML = `
    <h2>Invite a puppy</h2>
    <label>
      Name
      <input name="name" type="text" required />
    </label>
    <label>
      Breed
      <input name="breed" type="text" required />
    </label>
    <label>
      Status
      <select name="status">
        <option value="bench">Bench</option>
        <option value="field">Field</option>
      </select>
    </label>
    <label>
      Image URL
      <input name="imageUrl" type="text" />
    </label>
    <label>
      Team
      <select name="teamId">
        <option value="">No team</option>
      </select>
    </label>
    <button type="submit">Invite puppy</button>
  `;

  // Add team options
  const $teamSelect = $form.querySelector("select[name='teamId']");
  allTeams.forEach((team) => {
    const $option = document.createElement("option");
    $option.value = team.id;
    $option.textContent = team.name;
    $teamSelect.append($option);
  });

  $form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const playerData = {
      name: $form.elements.name.value,
      breed: $form.elements.breed.value,
      status: $form.elements.status.value,
      imageUrl: $form.elements.imageUrl.value,
      teamId: $form.elements.teamId.value,
    };
    await addPlayer(playerData);
    await fetchAllPlayers();
    render();
  });
  return $form;
}

//Render
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = "";

  const $left = document.createElement("div");
  $left.classList.add("left-panel");

  const $right = document.createElement("div");
  $right.classList.add("right-panel");

  $left.append(PlayerList(), NewPlayerForm());
  $right.append(PlayerDetail());
  $app.append($left, $right);
}

async function init() {
  await fetchAllPlayers();
  await fetchAllTeams();
  render();
}
init();
