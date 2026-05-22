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
//it gets used in the PuppyListItem function and passed a puppy ID of the cliked puppy
async function getPuppy(id) {
  try {
    const response = await fetch(API + PLAYERS + "/" + id);
    const result = await response.json();
    selectedPuppy = result.data.player;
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
    render();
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

//This builds a ul tag, will be used in render to build list
//add a puppies class to the ul to be used for styling
//it then maps through the puppies array using the puppylistItem function
//this is then used to spread the results into the ul with replace children
function fullPuppyList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("puppies");

  const $puppies = puppies.map(puppyListItem);
  $ul.replaceChildren(...$puppies);

  return $ul;
}

//this funtion lets a puppy be clicked on and shows details.
//if there is no currently selected puppy, text is displayed instead
//it builds out the HTMl so that I can be called on in the render
function pickAPuppy() {
  if (!selectedPuppy) {
    const $p = document.createElement("p");
    $p.textContent = "Click on a player to see their stats";
    return $p;
  }

  //New puppies dont get assigned a team, this was breaking the render
  //added a ? operator. This says if selectedpuppy has a team, show the team name
  //if it does not set it to unassigned.
  const $puppy = document.createElement("section");
  $puppy.classList.add("highlightedPlayer");
  $puppy.innerHTML = `
  <h2>Player Info</h2>
<img alt="a picture of ${selectedPuppy.name} the ${selectedPuppy.breed}" src="${selectedPuppy.imageUrl}">
<p>Name ${selectedPuppy.name}</p>
<p>ID:${selectedPuppy.id}</p>
<p>Breed:${selectedPuppy.breed}</p>
<p>Team:${selectedPuppy.team?.name || "Free Agent"}</p>
<p>Status:${selectedPuppy.status}</p>
<button id="delete">Remove player</button>
`;
  //This adds an event listener to the the button in this section
  //it should then pass the ID of the selected puppy to the remove function
  const $delete = $puppy.querySelector("button#delete");
  $delete.addEventListener("click", async function (event) {
    await removePuppy(selectedPuppy.id);
  });
  return $puppy;
}

//This creates a form and capture the users input to create a new puppy player
function NewPuppyPlayer() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
Name:
  <input name="name" required />
</label>
<label>
Breed:
  <input name="breed" required />
</label>
<label>
Status:

  <select name="status" required>
  <option value="bench">Bench</option>
  <option value="field">Field</option>
  </select>
</label>
<label>
Image URL:
  <input name="imageUrl" />
</label>
<label>
Team:

  <select id="team" name="teamId">
  <option value="">Free Agent</option>
  </select>
</label>
<button id="addPuppy">Add Puppy to Roster</button>


    `;
  //OPTIONAL EXERCISE
  //This function loops through the teams array gotten from the API
  //It then creates an option tag
  //the option tag is given a value of team ID, this is what is collect from the form for the post
  //but the option displays the team name to the user
  //the default option is already built into the form creation.
  teams.forEach((team) => {
    const $option = document.createElement("option");
    $option.value = team.id;
    $option.textContent = team.name;
    $form.querySelector("select#team").append($option);
  });

  $form.addEventListener("submit", function (event) {
    event.preventDefault();

    const data = new FormData($form);
    addPuppy({
      name: data.get("name"),
      breed: data.get("breed"),
      status: data.get("status"),
      imageUrl: data.get("imageUrl"),
      teamId: data.get("teamId"),
    });
  });
  return $form;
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
          <selectedPuppy></selectedPuppy>
        </section>
      </main>`;

  $app.querySelector("PuppyList").replaceWith(fullPuppyList());
  $app.querySelector("selectedPuppy").replaceWith(pickAPuppy());
  $app.querySelector("NewPuppyForm").replaceWith(NewPuppyPlayer());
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
