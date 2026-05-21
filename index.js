// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/COREY"; // Make sure to change this!
const API = BASE + COHORT;
const PLAYERS = "/players";
const TEAMS = "/teams";

//=====State=====
let puppies = [];
let selectedPuppy;
let teams = [];

//=====API=====

//===get===
//function to get all the player puppies from the API
async function getPuppies() {
  try {
    const response = await fetch(API + PLAYERS);
    const result = await response.json();
    puppies = result.data.players;
    render();
  } catch (e) {
    console.error("There was an error in getPuppies", e);
  }
}
//function to get the details of a single player puppy
async function getPuppy(id) {
  try {
    const response = await fetch(API + PLAYERS + "/" + id);
    const result = await response.json();
    selectedPuppy = result.data.players;
    render();
  } catch (e) {
    console.error("There was an error in getPuppy", e);
  }
}
//function to get all the teams from the api
async function getTeams() {
  try {
    const response = await fetch(API + TEAMS);
    const result = await response.json();
    teams = result.data.teams;
    render();
  } catch (e) {
    console.error("There was an error in getTeams", e);
  }
}

//===post===
//function to add a new puppy player to the api
async function addPuppy(newPuppy) {
  try {
    await fetch(API + PLAYERS, {
      method: "POST",
      headers: { "content-Type": "application/json" },
      body: JSON.stringify(newPuppy),
    });
    await getPuppies();
  } catch (e) {
    console.error("There was an error on addPuppy", e);
  }
}

//===delete===
//function to remove a player from the API
async function removePuppy(id) {
  try {
    await fetch(API + PLAYERS + "/" + id, {
      method: "DELETE",
    });
    selectedPuppy = undefined;
    getPuppies();
  } catch (e) {
    console.error("There was an error on removePuppy", e);
  }
}

//=====Compnents======
//Takes an individual puppy and builds a Li item for them.
//it creates an <a> tag that points to selected. So it should move the page to the selected section
//it also adds a class of pickedPuppy to the Li item, if that puppies ID matches the selctedPuppy
//that class can be used for styling.
function puppyListItem(puppy) {
  const $li = document.createElement("li");

  if (puppy.id === selectedPuppy?.id) {
    $li.classList.add("pickedPuppy");
  }

  $li.innerHTML = `
    <a href="#selected">${puppy.name}</a>`;
  $li.addEventListener("click", function () {
    getPuppy(puppy.id);
  });
  return $li;
}

function fullPuppyList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("puppies");

  const $puppies = puppies.map(puppyListItem);
  $ul.replaceChildren(...$puppies);

  return $ul;
}

//=====Render=====
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Welcome to the Puppy Bowl</h1>
      <main>
        <section>
          <h2>Meet Our Players</h2>
          <PuppyList></PuppyList>
          <h2>Add a New Player</h2>
          <NewPuppyForm></NewPuppyForm>
        </section>
        <section id="selectedPlayer">
          <h2>Player Info</h2>
          <selectedPuppy></selectedPuppy>
        </section>
      </main>`;

  $app.querySelector("PuppyList").replaceWith(fullPuppyList());
  //   $app.querySelector("FINDTHIS").replaceWith(replaceWithTHis());
  //   $app.querySelector("FINDTHIS").replaceWith(replaceWithTHis());
  //   $app.querySelector("FINDTHIS").replaceWith(replaceWithTHis());
}

//=====Initializer=====
//This function calls everything and gets the page started
async function init() {
  await getPuppies();
  await getTeams();
  render();
}

//calling the initilizer function
init();
