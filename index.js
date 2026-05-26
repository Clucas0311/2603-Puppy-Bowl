// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/2603-carlos"; // Make sure to change this!
const API = BASE + COHORT + "/players";

// *****STATE********

const $state = {
  players: [], //it will be an array of players
  onePlayer: null, //no player selected yet
};
//style
const $addStyle = () => {
  Object.assign(document.body.style, {
    display: "grid",
    gridTemplateColumns: "450px 1fr",
    gridTemplateRows: "auto 1fr",
    gap: "30px 50px",
    alignItems: "start",
    fontFamily: "Arial, sans-serif",
    padding: "30px",
    margin: "0",
  });
};

//fetching all players
const $fectchAllPlayers = async () => {
  try {
    const $response = await fetch(API);
    const $json = await $response.json();
    $state.players = $json.data.players;
  } catch (error) {
    console.error("Something is wrong! not able to fetch players!", error);
  }
};
//fetching a single player
const $fetchOnePlayer = async (id) => {
  try {
    const $response = await fetch(`${API}/${id}`);
    const $json = await $response.json();
    $state.onePlayer = $json.data.player;
  } catch (error) {
    console.error("Ugh!, There was an error fetching the player!", error);
  }
};
//to add a new puppy
const $addNewPlayer = async (puppyPlayer) => {
  try {
    const $response = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(puppyPlayer), //to convert the object (puppy) into a json doc
    });
    const $json = await $response.json();
    return $json;
  } catch (error) {
    console.error("Ooops, we couldnt add the puppy", error);
  }
};
//delete a puppy
const $deletePlayer = async (id) => {
  try {
    const $response = await fetch(`${API}/${id}`, {
      method: "DELETE",
    });
    const $json = await $response.json();
    return $json;
  } catch (error) {
    console.error(`Whoopsy, couldnt delete puppy ${id}`, error);
  }
};
// Rendering
//all players
const $renderingAllPlayers = () => {
  const $container = document.getElementById("all-players-container");

  if (!$container) return;

  //style left column
  Object.assign($container.style, {
    gridColumn: "1",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  });

  //clear the container
  $container.replaceChildren();

  if (!$state.players || $state.players.length === 0) {
    const $noPlayersMessage = document.createElement("p");
    $noPlayersMessage.textContent = "No players found";
    $container.append($noPlayersMessage);
    return;
  }
  $state.players.forEach((player, index) => {
    //the main card container
    const $playerCard = document.createElement("div");
    $playerCard.classList.add("player-card");

    //borders
    Object.assign($playerCard.style, {
      display: "flex",
      alignItems: "center",
      border: "1px solid #000000",
      borderStyle: index % 2 === 0 ? "dashed" : "solid",
      borderRadius: "6px",
      cursor: "pointer",
    });

    //player name heading
    const $nameHeading = document.createElement("h3");
    $nameHeading.textContent = player.name;
    //heading styling
    Object.assign($nameHeading.style, {
      margin: "0",
      fontSize: "16px",
      fontweight: "normal",
    });
    //player image
    const $playerImage = document.createElement("img");
    $playerImage.src = player.imageUrl;
    $playerImage.alt = `photo of ${player.name}`;
    // $playerImage.classList.add("player-img");

    //player image styling
    Object.assign($playerImage.style, {
      width: "50px",
      height: "50px",
      objectFit: "cover",
      borderRadius: "4px",
      marginRight: "15px",
    });
    //make clickable
    $playerCard.addEventListener("click", async () => {
      await $fetchOnePlayer(player.id);
      $renderingOnePlayer();
    });

    //append to the main container
    $playerCard.append($playerImage, $nameHeading);
    $container.append($playerCard);
  });
};
// });
//THE FORM
const $renderingForm = () => {
  const $container = document.getElementById("all-players-container");

  if (document.getElementById("new-player-form")) return;

  //the form itself
  const $form = document.createElement("form");
  $form.id = "new-player-form";

  //form style
  Object.assign($form.style, {
    gridColumn: "1",
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
  });

  //the title
  const $formTitle = document.createElement("h2");
  $formTitle.textContent = "Invite a Puppy";
  $formTitle.style.fontSize = "16px";
  $formTitle.style.marginBottom = "10px";

  //function to easy style text fields
  const createStyledInputBlock = (
    labelText,
    type = "text",
    isDropdown = false,
  ) => {
    const $label = document.createElement("label");
    $label.textContent = labelText;
    Object.assign($label.style, {
      fontSize: "13px",
      marginBottom: "3px",
    });
    let $input;
    if (isDropdown) {
      $input = document.createElement("select");
      const $optBench = document.createElement("option");
      $optBench.value = "bench";
      $optBench.textContent = "Bench";
      const $optField = document.createElement("option");
      $optField.value = "field";
      $optField.textContent = "Field";
      $input.append($optBench, $optField);
    } else {
      $input = document.createElement("input");
      $input.type = type;
    }

    Object.assign($input.style, {
      padding: "4px",
      marginBottom: "10px",
      border: "1px solid #767676",
      borderRadius: "2px",
      fontSize: "13px",
    });
    return { $label, $input };
  };

  const nameBlock = createStyledInputBlock("Name");
  nameBlock.$input.required = true;

  const breedBlock = createStyledInputBlock("Breed");
  breedBlock.$input.required = true;

  const statusBlock = createStyledInputBlock("Status", "text", true);
  const imageBlock = createStyledInputBlock("Image URL");

  //submitt button
  const $submitButton = document.createElement("button");
  $submitButton.type = "submit";
  $submitButton.textContent = "Invite Puppy";

  //styling the button
  Object.assign($submitButton.style, {
    backgroundColor: "#efefef",
    border: "1px solid #767676",
    borderRadius: "3px",
    padding: "4px 10px",
    cursor: "pointer",
    fontSize: "13px",
    width: "max-content",
  });

  //button event
  $form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const $newPuppyData = {
      name: nameBlock.$input.value,
      breed: breedBlock.$input.value,
      status: statusBlock.$input.value,
      imageUrl: imageBlock.$input.value || "https://placedog.net/500",
    };
    await $addNewPlayer($newPuppyData);

    $form.reset();
    await $fectchAllPlayers();
    // $renderingAllPlayers();
    $renderingForm();
  });

  $form.append(
    $formTitle,
    nameBlock.$label,
    nameBlock.$input,
    breedBlock.$label,
    breedBlock.$input,
    statusBlock.$label,
    statusBlock.$input,
    imageBlock.$label,
    imageBlock.$input,
    $submitButton,
  );

  $container.after($form);
};

//redering a single puppy
const $renderingOnePlayer = () => {
  const $detailcontainer = document.getElementById("player-detail-container");
  const $bannerContainer = document.getElementById("page-header-banner");

  Object.assign($detailcontainer.style, {
    gridColumn: "2",
    gridRow: "2",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
    // minHeight: "70vh",
    paddingLeft: "20px",
  });

  //clear container
  $detailcontainer.replaceChildren();
  if ($bannerContainer) $bannerContainer.replaceChildren();
  const $player = $state.onePlayer;

  if (!$detailcontainer) return;

  if (!$player) {
    if ($bannerContainer) {
      const $defaultMessage = document.createElement("p");
      $defaultMessage.textContent = "Select a puppy to see details";
      Object.assign($defaultMessage.style, {
        margin: "0 0 30px 0",
        fontSize: "26px",
        fontWeight: "bold",
        color: "#555",
        padding: "10px 0",
      });
      $bannerContainer.append($defaultMessage);
    }
    return;
  }

  //create the wrapper
  const $singleViewDiv = document.createElement("div");
  //   $singleViewDiv.classList.add("single-player-view");

  Object.assign($singleViewDiv.style, {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    maxWidth: "400px",
    width: "100%",
    marginTop: "10px",
  });

  //add title
  const $title = document.createElement("h2");
  $title.textContent = `${$player.name} (ID: ${$player.id})`;

  //output stats paragraph( this to avoid to repeat same code)
  const $stateLine = (label, value) => {
    const $p = document.createElement("p");
    Object.assign($p.style, { margin: "4px 0", fontSize: "14px" });
    const $strong = document.createElement("strong");
    $strong.textContent = `${label}: `;
    $p.append($strong, value);
    return $p;
  };

  //player image
  const $detailImage = document.createElement("img");
  $detailImage.src = $player.imageUrl;
  $detailImage.alt = `photo of ${$player.name}`;
  //   $detailImage.classList.add("detail-img");
  Object.assign($detailImage.style, {
    width: "100%",
    maxWidth: "260px",
    height: "auto",
    borderRadius: "8px",
    marginBottom: "20px",
  });

  const $nameLine = $stateLine("Name", $player.name);
  const $idLine = $stateLine("ID", $player.id);
  const $breedLine = $stateLine("Breed", $player.breed);

  const $teamName = $player.team ? $player.team.name : "Unassigned";
  const $teamLine = $stateLine("Team", $teamName);
  const $statusLine = $stateLine("Status", $player.status);

  //delete button creation
  const $deleteButton = document.createElement("button");
  $deleteButton.id = "delete-button";
  $deleteButton.textContent = "Remove Puppy";
  Object.assign($deleteButton.style, {
    backgroundColor: "#efefef",
    border: "1px solid #767676",
    borderRadius: "3px",
    padding: "6px",
    cursor: "pointer",
    fontSize: "13px",
    width: "100%",
    marginTop: "10px",
  });

  //attaching the event to the button
  $deleteButton.addEventListener("click", async () => {
    await $deletePlayer($player.id);
    $state.onePlayer = null;
    await $fectchAllPlayers();
    $renderingAllPlayers();
    $renderingOnePlayer();
  });
  //appending all together
  $singleViewDiv.append(
    $detailImage,
    $nameLine,
    $idLine,
    $breedLine,
    $teamLine,
    $statusLine,
    $deleteButton,
  );
  $detailcontainer.append($singleViewDiv);
};
//initialization
const $init = async () => {
  if (!document.getElementById("page-header-banner")) {
    const $bannerDiv = document.createElement("div");
    $bannerDiv.id = "page-header-banner";
    // Force it to span across both columns at the very top of the grid
    Object.assign($bannerDiv.style, {
      gridColumn: "1 / -1",
      gridRow: "1",
      //   textAlign: "center",
      width: "100%",
    });
    document.body.append($bannerDiv);
  }

  //     if (!document.getElementById("player-detail-container")) {
  //     const $detailDiv = document.createElement("div");
  //     $detailDiv.id = "player-detail-container";
  //     document.body.append($detailDiv);
  //     }

  // if (!document.getElementById("all-players-container")) {
  //     const $rosterDiv = document.createElement("div");
  //     $rosterDiv.id = "all-players-container";
  //     document.body.append($rosterDiv);
  //   }

  if (!document.getElementById("all-players-container")) {
    const $rosterDiv = document.createElement("div");
    $rosterDiv.id = "all-players-container";
    Object.assign($rosterDiv.style, {
      gridRow: "2",
    });
    document.body.append($rosterDiv);
  }

  if (!document.getElementById("player-detail-container")) {
    const $detailDiv = document.createElement("div");
    $detailDiv.id = "player-detail-container";
    document.body.append($detailDiv);
  }
  $addStyle();

  await $fectchAllPlayers();
  $renderingAllPlayers();
  $renderingOnePlayer();
  $renderingForm();
};
$init();
