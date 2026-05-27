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
    const response = await fetch(API + "/" + id);
    const result = await response.json();
    selectedPuppy = result.data.player;
    render();
  } catch (error) {
    console.error(error);
  }
}

async function addPuppy(puppy) {
  try {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(puppy),
    });

    puppies = await getPuppies();
    render();
  } catch (error) {
    console.error(error);
  }
}

async function deletePuppy(id) {
  try {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });
    selectedPuppy = undefined;
    puppies = await getPuppies();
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
    await getPuppy(puppy.id);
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

function PuppyStats(puppy) {
  const $article = document.createElement("article");
  $article.classList.add("puppy");

  $article.innerHTML = `
        <h3>${puppy.name}</h3>

        <p>${puppy.breed}</p>
        <p>${puppy.status}</p>
        <p>${puppy.id}</p>
        <p></p>
        <figure>
            <img alt="${puppy.name}" src="${puppy.imageUrl}"/>
        </figure>
    
    
    
    `;
  $article.addEventListener("click", async function () {
    await getPuppy(puppy.id);
  });

  return $article;
}

function SelectedPuppy() {
  if (!selectedPuppy) {
    const $p = document.createElement("p");
    $p.textContent = "Please choose a puppy";
    return $p;
  }

  const $section = document.createElement("section");
  $section.classList.add("selectedPuppy");
  $section.innerHTML = `
    <h3>${selectedPuppy.name}</h3>
    <p> Breed: ${selectedPuppy.breed}</p>
    <p> ID: ${selectedPuppy.id}</p>
    <p> Status: ${selectedPuppy.status}</p>
    <p> Team Name: </p>
    <figure>
        <img alt="${selectedPuppy.name}" src = "${selectedPuppy.imageUrl}"/>
    </figure>
    <button>Delete</button>
  `;
  const $delete = $section.querySelector("button");
  $delete.addEventListener("click", async function () {
    await deletePuppy(selectedPuppy.id);
  });
  return $section;
}

function NewPuppyForm() {
  const $form = document.createElement("form");

  $form.innerHTML = `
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
                <option calue="field">Field</option>
            </select>
        </label>

        <label>
            Image Url
            <input name="imageUrl" type="text" required/>
        </label>
        <button>Add Player</button>
    `;
  $form.addEventListener("submit", function (event) {
    event.preventDefault();

    const data = new FormData($form);

    const newPuppy = {
      name: data.get("name"),
      breed: data.get("breed"),
      status: data.get("status"),
      imageUrl: data.get("imageUrl"),
    };
    addPuppy(newPuppy);
  });
  return $form;
}

// RENDER

function render() {
  const $app = document.querySelector("#app");

  $app.innerHTML = `
    <main>
        <section>
            <PuppyList></PuppyList>
        </section>

        <section>
            <h2>Add a puppy</h2>
            <NewPuppyForm></NewPuppyForm>
        </section>

        <section>
            <h2>Puppy Stats</h2>
            <SelectedPuppy></SelectedPuppy>
        </section>
    
    
    
    
    </main>
    
    
    
    `;
  $app.querySelector("PuppyList").replaceWith(PuppyList());
  $app.querySelector("NewPuppyForm").replaceWith(NewPuppyForm());
  $app.querySelector("SelectedPuppy").replaceWith(SelectedPuppy());
}

async function init() {
  await getPuppies();
}

init();
