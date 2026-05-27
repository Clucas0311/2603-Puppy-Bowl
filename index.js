// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/2603-PUPPIES";
const RESOURCE = "/players";
const API = BASE + COHORT + RESOURCE;

let puppies = [];
let selectedPuppy = null;

async function getPuppies() {
  try {
    const response = await fetch(API);
    const result = await response.json();
    puppies = result.data.players;
    render();
  } catch (error) {
    console.error(error);
  }
}

async function getPuppy(id) {
  try {
    const response = await fetch(API.players + "/" + id);
    const result = await response.json();
    selectedPuppy = result.data.player;
    render();
  } catch (error) {
    console.error(error);
  }
}

// COMPONENTS

function PuppyListItem(puppy) {
  const $li = document.createElement("li");

  $li.innerHTML = `
        <a href="#selected">${puppy.name}</a>
    `;

  $li.addEventListener("click", async function () {
    await getPuppy(player.id);
  });
  return $li;
}

function PuppyList() {
  const $ul = document.createElement("ul");

  $ul.classList.add("lineup");

  const $puppy = puppies.map(PuppyListItem);

  $ul.replaceChildren(...$puppy);

  return $ul;
}

// RENDER

function render() {
  const $app = document.querySelector("#app");

  $app.innerHTML = `
    <main>
        <section>
            <PuppyList></PuppyList>
        
        </section>
    
    
    
    
    </main>
    
    
    
    `;
  $app.querySelector("PuppyList").replaceWith(PuppyList());
}

async function init() {
  await getPuppies();
}

init();
