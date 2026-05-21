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
