
// --------------------------------------------------
// SCENES
// Read through the comments below to see what this section does
//
// TO CUSTOMIZE THIS SECTION
// 1) add fields for each scene, as relevant, to match your mockup
// 2) customize the scenes to fit your story
// 3) add any new fields to the function below
// --------------------------------------------------

// First, we create a variable for the current scene being displayed
let currentScene = "bedroom";

// Then, we create an object that stores the data for each scene,
const scenes = {
  // See "backyard" for the first example
 
  bedroom: {
    title: "Finally home from school!",
    image: "Bed.jpg",
    text: "You just came home from school and lots of work has been loaded up on you from your classes, your kinda stressted out about the things you have to get done. But you can decide to make decisions and actions that would help you feel better mentally that will help achieve your main objctive which is to finish all of your tasks. ",
    // you can choose how many choices to include
    // each choice can have text, an action, and/or nextScene
    choices: [
      {
        text: "Drink water (+5 energy, -5 pressure)",
         action: function () {
          updateEnergy(10);
          updatePressure(2);
        },
        nextScene: "livingroom"
      },
      {
        text: "Eat a snack (+5 energy, -5 pressure)",
         action: function () {
          updateEnergy(5);
          updatePressure(-5);
        },
        nextScene: "livingroom"
      },
      {
        text: "Take a break on your phone (+2 energy, -5 pressure)",
        action: function () {
          updateEnergy(2);
          updatePressure(-5);
        },
        nextScene: "livingroom"
      },
      {
        text: "Take a nap (+10 energy +2 pressure)",
        action: function () {
          updateEnergy(10);
          updatePressure(2);
        },
        nextScene: "livingroom"
      },
      {
          text: "Go to the livingroom",
          nextScene: "livingroom"
      },
      {
          text: "Go outside",
          nextScene: "outside"
      },
        {
          text: "Go to the kitchen",
          nextScene: "kitchen"
      },
        {
          text: "Go to the garage",
          nextScene: "garage"
      },
    ]
  },

  livingroom: {
    title: "Livingroom",
    image: "images (2).jpg",
    text: "You just entered the living room where your family is at. You have multiple choices of what you can do here that will determine how your day will turn out.",
    choices: [
      {
        text: "Watch tv laying down (+5 energy, +5 pressure)",
        action: function () {
          updateEnergy(5);
          updatePressure(5);
        },
        nextScene: "outside"
      },
      {
        text: "Talk to your family about your day (-4 energy, -2 pressure)",
        action: function () {
          updateEnergy(-4);
          updatePressure(-2);
        },
        nextScene: "outside"
      },
      {
        text: "Play with your dog (-5 energy -2 pressure)",
        action: function () {
          updateEnergy(-5);
          updatePressure(-2);
        },
        nextScene: "outside"
      },
      {
        text: "Take a nap (+ 10 Energy + 2 pressure)",
        action: function () {
          updateEnergy(10);
          updatePressure(2);
        },
        nextScene: "outside"
      },
      {
          text: "Go to the bedroom",
          nextScene: "bedroom"
      },
      {
          text: "Go outside",
          nextScene: "outside"
      },
        {
          text: "Go to the kitchen",
          nextScene: "kitchen"
      },
        {
          text: "Go to the garage",
          nextScene: "garage"
      },
    ]
  },

  outside: {
    title: "Outside",
    image: "outside.jpg",
    text: "Your outside trying to take some time outside of the house just to clear your head a bit. You have multiple activities you can do.",
    choices: [
      {
        text: "Go for a walk (-5 energy, -2 pressure)",
        action: function () {
          updateEnergy(-5);
          updatePressure(-2);
        },
        nextScene: "kitchen"
       
      },
       {
        text: "Go for a jog (-5 energy, -5 pressure)",
        action: function () {
          updateEnergy(-5);
          updatePressure(-5);
        },
        nextScene: "kitchen"
       
      },

       {
        text: "go to the store to buy a drink or food (+5 energy, -1 pressure)",
        action: function () {
          updateEnergy(5);
          updatePressure(-1);
        },
        nextScene: "kitchen"
       
      },
      
  
      
    ]
  },

   kitchen: {
    title: "Kitchen",
    image: "NNN.avif",
    text: "You came to the kitchen to most likely get something to drink or eat.",
    choices: [
      {
        text: "Eat a snack (+5 energy, -5 pressure)",
        action: function () {
          updateEnergy(5);
          updatePressure(-5);
        },
        nextScene: "garage"
      },
       {
        text: "Get a drink of water (+5 energy)",
        action: function () {
          updateEnergy(5);
        },
        nextScene: "garage"
      },
      
      {
        text: "cook a full meal (+10 energy, +5 pressure)",
        action: function () {
          updateEnergy(10);
          updatePressure(5);
        },
        nextScene: "garage"
      },
{
      },

    ]
  },

   garage: {
    title: "garage",
    image: "garage.jpg",
    text: "Your in the garage a place where things are stored and your family’s car is in there, theres also things you can do in the garage.",
     choices: [
      {
        text: "play with your skateboard (-5 energy, -2 pressure)",
        action: function () {
          updateEnergy(-5);
          updatePressure(-2);
        },
        nextScene: "Task"
      },
       {
        text: "Do some stretches (-5 energy -5 pressure)",
        action: function () {
          updateEnergy(-5);
          updatePressure(-5);
        },
        nextScene: "Task"
      },
      
      {
        text: "lift some weights (-10 energy, -5 pressure)",
        action: function () {
          updateEnergy(-10);
          updatePressure(-5);
        },
        nextScene: "Task"
      },

    ]
  },
  Task: {
    title: "Task",
    image: "Task.png",
    text: "You are in the task area where you can complete various tasks.",
    choices: [
      {
        text: "Complete Homework (-5 energy, -5 pressure)",
        action: function () {
          updateEnergy(-5);
          updatePressure(-5);
        },
        nextScene: "Ending"
      },
        {
        text: "Do Laundry (-5 energy, -5 pressure)",
        action: function () {
          updateEnergy(-5);
          updatePressure(-5);
        },
        nextScene: "Ending"
      },
      
      {
        text: "Do your chores (-5 energy, -10 pressure)",
        action: function () {
          updateEnergy(-5);
          updatePressure(-10);
        },
        nextScene: "Ending"
      },
      {
        text: "Clean Room (-5 energy, -5 pressure)",
        action: function () {
          updateEnergy(-5);
          updatePressure(-5);
        },
        nextScene: "Ending"
      }
      
    ]
  },
   Ending: {
    title: "Ending",
    image: "images (2).jpg",
    text: "You have reached the end of the game. You can choose to continue exploring or watch TV.",
    choices: [
      {
        text: "Watch tv laying down (+5 energy, +5 pressure)",
        action: function () {
          updateEnergy(5);
          updatePressure(5);
        },
        nextScene: "outside"
      },
      {
        text: "Talk to your family about your day (-4 energy, -2 pressure)",
        action: function () {
          updateEnergy(-4);
          updatePressure(-2);
        },
        nextScene: "outside"
      },
  
    ]
  },
};

// --------------------------------------------------
// UPDATE SCENES
// Read through the comments below to see what this section does
//
// TO CUSTOMIZE THIS SECTION
// 1) add a new const variable for each new field you added above
// Make sure to match the ids used in your mock up with the fields 
// 2) set the .textContent of each variable to the corresponding field in the scene object
// Use sceneTitle as a model
// --------------------------------------------------

// First, we create variables to hold the references to the HTML elements
// Technically you could just use document.getElementById('id-name') 
// in the function itself, but that would be very wordy 
// and make the code harder to read
const sceneTitle = document.getElementById("scene-title");
const sceneText = document.getElementById("scene-text");
const choicesContainer = document.getElementById("choices-container");
const sceneImage = document.getElementById("scene-image");

// Then, we create a function to update the scene,
function updateScene(sceneName) {

  //This update the variable currentScene with the new scene passed as a parameter
  currentScene = sceneName;

  //This accesses the scene object based on the scene name
  const scene = scenes[sceneName];

  // Here, for each html element, you change the textContent to match
  // the appropriate text from the scene object
  sceneTitle.textContent = scene.title;
  sceneText.textContent = scene.text;
  sceneImage.src = scene.image;

  // Clear the old buttons before creating new ones
  choicesContainer.innerHTML = "";

  // Loop through each choice in the scene, connecting an action and nextScene if included
  scene.choices.forEach(function (choice) {
    const button = document.createElement("button");

    button.textContent = choice.text;

    button.addEventListener("click", function () {
      if (choice.action) {
        choice.action();
      }

      if (choice.nextScene) {
        updateScene(choice.nextScene);
      }
    });

    choicesContainer.appendChild(button);
  });
}

// This updates the screen with the current scene
updateScene(currentScene);


// --------------------------------------------------
// HEALTH
// Read through the comments below to see what this section does
//
// TO CUSTOMIZE THIS SECTION
// Either customize the name from health to steps, stress, etc...
// OR
// create a copy of each step for each additional state you want to track throughout the game
// --------------------------------------------------

// Create a variable for health
let pressure = 50;

// Display current health
const pressureDisplay = document.getElementById("pressure-display");

// Create a function to update health 
function updatePressure(amount) {
  pressure += amount;
  pressureDisplay.textContent = pressure;
}

// This refreshes the health display
updatePressure(0);

//-----------
// Create a variable for energy
let energy = 50;

// Display current energy
const energyDisplay = document.getElementById("energy-display");

// Create a function to update energy 
function updateEnergy(amount) {
  energy += amount;
  energyDisplay.textContent = energy;
}

// This refreshes the energy display
updateEnergy(0);

// --------------------------------------------------
// INVENTORY
// Read through the comments below to see what this section does
//
// For now, you are probably leaving this section as is. 
// --------------------------------------------------

// Create a variable for inventory
let inventory = [];

// Display current inventory
const inventoryDisplay = document.querySelector("#inventory-display");
const messageDisplay = document.getElementById("message-display");

// Create a function to update inventory 
function pickUpItem(itemName) {
    // Add itemName to the inventory array
    // Show the updated inventory on the page
  inventory.push(itemName);
  inventoryDisplay.textContent = inventory.join(", ");
}

// --------------------------------------------------
// CONDITIONAL 
// Depending on how you want to implement the conditional logic, you may 
// simply adjust the names below or you may need to expand upon this section
// --------------------------------------------------

// Create a function that checks if the inventory contains one item and if so shows the win condition scene.
function unlockDoor() {
  if (inventory.includes("brass key")) {
    updateScene("solution");
  } else {
    messageDisplay.textContent = "The door is locked.";
  }
}

