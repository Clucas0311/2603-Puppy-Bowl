// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/2603-ERICA"; // Make sure to change this!
const API = BASE + COHORT;
 
// === State ===
// `players` holds the full roster fetched from the API.
// `selectedPlayer` is the puppy whose details are currently shown (or null).
let players = [];
let selectedPlayer = null;
 
// === API helpers ===
 
/** Fetch the full roster of players and store it in state. */
async function getPlayers() {
  try {
    const response = await fetch(API + "/players");
    const result = await response.json();
    players = result.data.players;
  } catch (error) {
    console.error("Failed to fetch players:", error);
    players = [];
  }
}
 
/** Fetch a single player (includes team info) and store it as selected. */
async function getPlayer(id) {
  try {
    const response = await fetch(API + "/players/" + id);
    const result = await response.json();
    selectedPlayer = result.data.player;
  } catch (error) {
    console.error(`Failed to fetch player #${id}:`, error);
  }
}
 
/** Add a new player to the roster, then refresh the roster. */
async function addPlayer(player) {
  try {
    const response = await fetch(API + "/players", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(player),
    });
    const result = await response.json();
    if (!result.success) {
      throw new Error(result.error?.message || "Could not add player");
    }
    await getPlayers();
    render();
  } catch (error) {
    console.error("Failed to add player:", error);
  }
}
 
/** Remove a player from the roster, clear the selection, then refresh. */
async function removePlayer(id) {
  try {
    await fetch(API + "/players/" + id, { method: "DELETE" });
    selectedPlayer = null;
    await getPlayers();
    render();
  } catch (error) {
    console.error(`Failed to remove player #${id}:`, error);
  }
}
 
// === Components ===
 
/** A single puppy in the roster list. Clicking it selects that puppy. */
function PlayerListItem(player) {
  const li = document.createElement("li");
  li.classList.add("roster-item");
  if (selectedPlayer && selectedPlayer.id === player.id) {
    li.classList.add("selected");
  }
 
  const img = document.createElement("img");
  img.src = player.imageUrl;
  img.alt = player.name;
 
  const name = document.createElement("span");
  name.textContent = player.name;
 
  li.append(img, name);
 
  li.addEventListener("click", async () => {
    await getPlayer(player.id);
    render();
  });
 
  return li;
}
 
/** The roster: a list of every puppy from the API. */
function PlayerList() {
  const ul = document.createElement("ul");
  ul.classList.add("roster");
  const items = players.map(PlayerListItem);
  ul.replaceChildren(...items);
  return ul;
}
 
/**
 * The details panel for the selected puppy. Shows a prompt when nothing is
 * selected, otherwise name, id, breed, status, image, and team (or Unassigned),
 * plus a "Remove from roster" button.
 */
function PlayerDetails() {
  const section = document.createElement("section");
  section.classList.add("details");
 
  if (!selectedPlayer) {
    section.innerHTML = `<p class="placeholder">Please select a puppy to see more details.</p>`;
    return section;
  }
 
  const p = selectedPlayer;
  const teamName = p.team ? p.team.name : "Unassigned";
 
  section.innerHTML = `
    <img src="${p.imageUrl}" alt="${p.name}" />
    <h2>${p.name}</h2>
    <p><strong>ID:</strong> ${p.id}</p>
    <p><strong>Breed:</strong> ${p.breed}</p>
    <p><strong>Status:</strong> ${p.status}</p>
    <p><strong>Team:</strong> ${teamName}</p>
    <button class="remove-btn">Remove from roster</button>
  `;
 
  section
    .querySelector(".remove-btn")
    .addEventListener("click", () => removePlayer(p.id));
 
  return section;
}
 
/** The form for adding a new puppy to the roster. */
function NewPlayerForm() {
  const form = document.createElement("form");
  form.classList.add("new-player-form");
  form.innerHTML = `
    <h2>Add a puppy</h2>
    <label>
      Name
      <input type="text" name="name" required />
    </label>
    <label>
      Breed
      <input type="text" name="breed" required />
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
      <input type="url" name="imageUrl" placeholder="https://..." />
    </label>
    <button type="submit">Add to roster</button>
  `;
 
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    // FormData reads each control by its `name`, which avoids the gotcha where
    // `form.name` resolves to the form element's own name property.
    const data = new FormData(form);
    const newPlayer = {
      name: data.get("name"),
      breed: data.get("breed"),
      status: data.get("status"),
      // Fall back to a placeholder image if none is provided.
      imageUrl: data.get("imageUrl") || "https://placedog.net/300/300",
    };
    addPlayer(newPlayer);
    form.reset();
  });
 
  return form;
}
 
// === Render ===
 
/** Build the whole app from the current state. */
function render() {
  const app = document.querySelector("#app");
  app.innerHTML = `
    <h1>Puppy Bowl</h1>
    <main>
      <section class="roster-section">
        <h2>Roster</h2>
        <div id="roster-container"></div>
        <div id="form-container"></div>
      </section>
      <div id="details-container"></div>
    </main>
  `;
 
  app.querySelector("#roster-container").append(PlayerList());
  app.querySelector("#form-container").append(NewPlayerForm());
  app.querySelector("#details-container").append(PlayerDetails());
}
 
/** Fetch the initial roster and render the app. */
async function init() {
  await getPlayers();
  render();
}
 
init();
