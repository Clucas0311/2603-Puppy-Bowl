// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/COREY"; // Make sure to change this!
const API = BASE + COHORT;
const PLAYERS = "/players";
const TEAMS = "/teams";

//=====State=====
let puppies = [];
let selectedPuppy;

//=====API=====

//===get===
//function to get all the player puppies from the API
async function getPuppies() {
  try {
    const response = await fetch(API + PLAYERS);
    const result = await response.json();
    puppies = result.data;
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
    puppies = result.data;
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
    puppies = result.data;
    render();
  } catch (e) {
    console.error("There was an error in getTeams", e);
  }
}

//===post===
//function to add a new puppy player to the api
async function addPlayer(newPlayer) {
  try {
    await fetch(API + PLAYERS, {
      method: "POST",
      headers: { "content-Type": "application/json" },
      body: JSON.stringify(newPlayer),
    });
    await getParties();
  } catch (e) {
    console.error("There was an error on addPlayer", e);
  }
}

//===delete===
//function to remove a player from the API
async function removePlayer(id) {
  try {
    await fetch(API + PLAYERS + "/" + id, {
      method: "DELETE",
    });
    selectedPuppy = undefined;
    getPuppies();
  } catch (error) {
    console.error("There was an error on removePLayer", e);
  }
}

//=====Compnents======


//=====Render=====
function render(){
    const $app = document.querySelector(#app);
    $app.innerHTML=``


    $app.querySelector("FINDTHIS").replaceWith(replaceWithTHis());
}


//=====Initializer=====
//This function calls everything and gets the page started
async function init(){
    await getPuppies();
    await getTeams();
    render();
}

//calling the initilizer function
init()