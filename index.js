// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api/";
const COHORT = "2603-ASHER";
const RESOURCE = "/players";
const API = BASE + COHORT + RESOURCE;
console.log(API);

// === STATE ===
let puppies = []; // this is the array of players
let selectedPuppy;
//
//
//
// updates state w/ all players from APi
async function getPuppies() {
  try {
    const response = await fetch(API);
    const result = await response.json();
    puppies = result.data.players;
    render();
    return puppies;
  } catch (e) {
    console.error(e);
  }

  //console.log(puppies);
}
//
//
async function AddPupper(player) {
  try {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(player),
    });
    getPuppies();
    render();
  } catch (e) {
    console.error(e);
  }
}
//
//
async function getPuppy(id) {
  try {
    const response = await fetch(API + "/" + id);
    const result = await response.json();
    selectedPuppy = result.data.players;
    render();
  } catch (e) {
    console.error(e);
  }
  //return selectedPuppy;
}
//
//
async function deletePupper(id) {
  try {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });
    selectedPuppy = undefined;

    getPuppies();
  } catch (e) {
    console.error(e);
  }
}
//

// ===COMPONENTS===

//
function PuppyListItem(player) {
  const $pupper = document.createElement("article");
  $pupper.classList.add("pupper");

  if (player.id === selectedPuppy?.id) {
    $pupper.classList.add("picked");
  }

  $pupper.innerHTML = `
  <h3 href="#selected">${player.name}</h3>
  `;

  $pupper.addEventListener("click", async function () {
    await getPuppy(player.id);
    selectedPuppy = player;
    console.log("click");
    console.log(player.name, player.breed, selectedPuppy.name);
    render();
  });
  return $pupper;
}
//
//
function PuppyList() {
  const $playerlist = document.createElement("list");
  $playerlist.classList.add("list");

  const $puppies = puppies.map(PuppyListItem);
  $playerlist.replaceChildren(...$puppies);

  return $playerlist;
}
//
//
function NewPlayerForm(player) {
  const $form = document.createElement("form");
  $form.classList.add("form");
  $form.innerHTML = `
  <label>
    Name
  </label>
   <input name="name" class="doggo" type = "text">
  <label>
   Breed
  </label>
   <input name="Breed" class="doggo" type="text">
  <label>
   Status
  </label>
   <input name="Status" class="doggo" type = "text">
  <label>
   Image URL
  </label>
   <input name="IMG URL" class="doggo" type = "url">
  
  <button class="button">Invite</button>
  `;

  $form.addEventListener("submit", function () {
    event.preventDefault();

    const $data = new FormData($form);
    const PlayerObject = {
      name: $data.get("name"),
      breed: $data.get("Breed"),
      status: $data.get("Status"),
      imgURL: $data.get("IMG URL"),
    };
    AddPupper(PlayerObject);
  });
  return $form;
}
//
//
function SelectedPuppy() {
  if (!selectedPuppy) {
    const $p = document.createElement("p");
    $p.classList.add("p");
    $p.textContent = "Select a Player to learn more <3";
    return $p;
  }

  const $playercard = document.createElement("section");
  $playercard.classList.add("selected");

  $playercard.innerHTML = `
  <img alt="${selectedPuppy.name}"src="${selectedPuppy.imageUrl}" />
  <card class = "info">
    <h3>Name: ${selectedPuppy.name}</h3>
    <h3>ID: ${selectedPuppy.id}</h3>
   <h3>Breed: ${selectedPuppy.breed}</h3>
   <h3>Team: ${selectedPuppy.teamId}</h3>
   <h3>Status: ${selectedPuppy.status}</h3>
  </card>
  <button class ="button" class="deleted" >Remove from Roster</button>
  `;
  const $delete = $playercard.querySelector("button");

  $delete.addEventListener("click", async function () {
    await deletePupper(selectedPuppy.id);
  });

  return $playercard;
}
//

// ===RENDER===

//
function render() {
  const $app = document.querySelector("#app");

  $app.innerHTML = `
    <h1>Puppy Bowl</h1>
    <main>
     <section>
       <h2>Players</h2>
        <PuppyList></PuppyList>
     </section>
     <section id ="picked">
        <h2>Player Details</h2>
       <SelectedPuppy></SelectedPuppy>
     </section>
      <section>
       <h2>Invite a Puppy!!</h2>
       <NewPlayerForm></NewPlayerForm>
     </section>
    </main>
    `;
  $app.querySelector("PuppyList").replaceWith(PuppyList());
  $app.querySelector("SelectedPuppy").replaceWith(SelectedPuppy());
  $app.querySelector("NewPlayerForm").replaceWith(NewPlayerForm());
}
//
//
async function init() {
  puppies = await getPuppies();

  render();
}
//
//
init();
