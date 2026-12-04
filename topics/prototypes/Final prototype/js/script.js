/**
 * Out of Place 
 * Athanasia (Sia) Iliopoulos 
 * 
 * "Out of Place" is a interactive game where you are stuck in a creepy unsettling room that changes as levels increase. When the room changes, you as a player will need to remember what has changed. Once yoy recognized what has changed or missing, click on that area. There will be three interactive levels to this game. 
 * 
 */

"use strict";

// Background images

let roomBackground;
let instructionsBackground;

// Current screen
let currentScreen = "title";

// Next level screen
let nextLevel = "level2";

// Game state
let gameOver = false;

// Level button positions
let level1X = 150;
let level2X = 320;
let level3X = 490;
let levelY = 320;
let levelSize = 120;

// object images
let dresserImage;
let lampImage;
let mirrorImage;
let corruptedMirrorImage;
let bunnyImage;

// Changed mirror 
let mirrorChanged = false;

// Bunny visibility
let bunnyVisible = true;
let rockingChairImage;
let entityImage;

//  Level 1 Entity movement
let entityX = -180;
let entitySpeed = 7;
let entityMoving = false;

// Level 2 entity
let entityAppearances = 0;
let entityVisible = false;
let entityX2 = 0;
let entityY2 = 0;
let entitySize2 = 150;
let entityTimer = 0;

// Health heart image
let heartImage;

// Level timer
let timer = 10;
let startTime;
let memorizing = true;

// Loading screen timer
let loadingStartTime;
let loadingDuration = 3;
let showingLoadingScreen = false;

// Player health
let health = [true, true, true];

// Ending dialogue
let showingEndingDialogue = false;
let endingDialogueNumber = 0;

/**
 * Canvas setup for the game 
 */
async function setup() {
    // Canvas size
    createCanvas(640, 600);

    // Load background image
    roomBackground = await
        loadImage("assets/images/bloodyroom.png");

    // Load instructions background
    instructionsBackground = await
        loadImage("assets/images/instructionsscreen.png");

    // Load Level 1 objects
    dresserImage = await loadImage("assets/images/dresser.png");
    lampImage = await loadImage("assets/images/lamp.png");
    mirrorImage = await loadImage("assets/images/mirror.png");
    bunnyImage = await loadImage("assets/images/stuffedbunny.png");
    heartImage = await loadImage("assets/images/heart.png");
    entityImage = await loadImage("assets/images/entity.png");
    corruptedMirrorImage = await loadImage("assets/images/entitymirror.png");
    rockingChairImage = await loadImage("assets/images/Chair.png");
}

/**
 * Displays the game title
 */
function drawTitle() {

    push();

    // Title font
    textFont("Chiller");

    // Title alignment
    textAlign(CENTER, CENTER);
    textSize(80);

    // Red shadow
    fill("#650000");
    text("OUT OF PLACE", 323, 100);

    // Main title
    fill("#ffc8e3");
    text("OUT OF PLACE", 320, 100);


    pop();
}

/**
 * Displays the play button
 */
function drawPlayButton() {
    push();
    rectMode(CENTER);
    strokeWeight(2);
    stroke("#ffc8e3");
    fill("#3f0101");
    rect(320, 340, 140, 55);

    textAlign(CENTER, CENTER);
    textFont("Chiller");
    textSize(40);
    noStroke();
    fill("#ffc8e3");
    text("PLAY", 320, 345);
    pop();
}

/**
 * Displays the instructions button
 */
function drawInstructionsButton() {
    push();

    // Button text alignment
    textAlign(CENTER, CENTER);
    textFont("Chiller");
    textSize(50);

    // Red shadow

    fill("#650000");
    text("INSTRUCTIONS", 323, 253);

    // Main text
    fill("#ffc8e3");
    text("INSTRUCTIONS", 320, 250);

    pop();
}

/**
 * Displays the instructions screen
 */
function drawInstructionsScreen() {

    push();

    textAlign(CENTER, CENTER);
    textFont("Chiller");
    textSize(70);

    // Red shadow
    fill("#650000");
    text("HOW TO PLAY", 323, 150);

    // Main title
    fill("#ffc8e3");
    text("HOW TO PLAY", 320, 147);

    // Instructions
    textFont("impact");
    textSize(22);
    fill("#ffc8e3");

    text("Look carefully at the room.", 320, 250);
    text("You have 10 seconds to remember where everything is.", 320, 290);
    text("When something changes or disappears,", 320, 330);
    text("Click on the area that is different.", 320, 365);
    text("Remember wrong, you lose a heart.", 320, 400);

    // Back button for instructions screen

    textFont("Chiller");
    textSize(30);

    // Red shadow
    fill("#650000");
    text("BACK", 102, 503);

    // Main text
    fill("#ffc8e3");
    text("BACK", 100, 500);

    pop();
}

/**
 * Displays the level selection screen
 */
function drawLevelSelectionScreen() {

    push();

    // Level selection title

    textFont("Chiller");

    // Title alignment
    textAlign(CENTER, CENTER);
    textSize(70);

    // Red shadow
    fill("#650000");
    text("LEVEL SELECTION", 323, 120);

    // Main title
    fill("#ffc8e3");
    text("LEVEL SELECTION", 320, 117);

    // Level buttons

    // Level selection circles
    stroke("#ffc8e3");
    strokeWeight(3);
    fill("#3f0101");

    ellipse(level1X, levelY, levelSize, levelSize);
    ellipse(level2X, levelY, levelSize, levelSize);
    ellipse(level3X, levelY, levelSize, levelSize);

    // Level numbers

    textFont("Chiller");
    textAlign(CENTER, CENTER);
    textSize(70);
    fill("#ffc8e3");

    strokeWeight(1.5);
    text("1", level1X, levelY);
    text("2", level2X, levelY);
    text("3", level3X, levelY);

    // back button for level selection screen

    noStroke();
    textFont("Chiller");
    textSize(30);

    // Red shadow
    fill("#650000");
    text("BACK", 102, 503);

    // Main text
    fill("#ffc8e3");
    text("BACK", 100, 500);

    pop();

}

/**
 * Displays Level 1
 */
function drawLevel1Screen() {

    // Timer countdown
    if (memorizing === true) {
        timer = 10 - (millis() - startTime) / 1000;

        if (timer <= 0) {
            timer = 0;
            memorizing = false;
            bunnyVisible = false;

            // Loading screen
            showingLoadingScreen = true;
            loadingStartTime = millis();

        }
    }

    // Show black screen for 3 seconds
    if (showingLoadingScreen === true) {
        drawLoadingScreen();

        if (millis() - loadingStartTime >= loadingDuration * 1000) {
            showingLoadingScreen = false;
            entityMoving = true;
        }

        return;
    }

    // Room background
    image(roomBackground, 0, 0, 640, 600);

    // Objects

    // Lamp
    image(lampImage, 210, 90, 200, 250);

    // Dresser
    image(dresserImage, 170, 120, 400, 400);

    // Mirror
    image(mirrorImage, 400, 50, 370, 500);

    // Rocking chair
    image(rockingChairImage, -70, 180, 400, 450);

    // Stuffed bunny
    if (bunnyVisible === true) {
        image(bunnyImage, 300, 350, 210, 240);
    }


    // Move entity across the room
    if (entityMoving === true) {

        entityX = entityX + entitySpeed;

        // Display entity
        image(entityImage, entityX, -50, 500, 700);

        // Stop moving once entity leaves the screen
        if (entityX > 640) {
            entityMoving = false;
        }
    }

    // Timer display

    push();

    textFont("Chiller");
    textSize(50);
    textAlign(CENTER, CENTER);
    noStroke();

    // Red shadow
    fill("#650000");
    text(ceil(timer), 583, 43);

    // Pink timer
    fill("#ffc8e3");
    text(ceil(timer), 580, 40);

    pop();

    // Display health
    drawHealth();
}

/**
 * Displays the player's health
 */
function drawHealth() {

    // Draw each remaining heart
    for (let i = 0; i < health.length; i++) {

        if (health[i] === true) {
            image(heartImage, 20 + i * 90, 20, 80, 80);
        }

    }
}

/**
 * Displays the game over screen
 */
function drawGameOverScreen() {

    // Background image
    image(instructionsBackground, 0, 0, 640, 600);

    // YOU DIED title
    push();

    textFont("Chiller");
    textSize(100);
    textAlign(CENTER, CENTER);
    noStroke();

    // Dark red shadow
    fill("#650000");
    text("YOU DIED", 323, 183);

    // Main pink title
    fill("#ffc8e3");
    text("YOU DIED", 320, 180);

    pop();

    // Retry button
    push();

    rectMode(CENTER);
    strokeWeight(2);
    stroke("#ffc8e3");
    fill("#3f0101");

    // Button background
    rect(320, 360, 140, 55);

    // Retry text
    textAlign(CENTER, CENTER);
    textFont("Chiller");
    textSize(40);
    noStroke();
    fill("#ffc8e3");
    text("RETRY", 320, 365);

    pop();
}

/**
 * Displays the next level screen
 */
function drawNextLevelScreen() {

    // Background image
    image(instructionsBackground, 0, 0, 640, 600);

    // Next level title
    push();

    textFont("Chiller");
    textAlign(CENTER, CENTER);
    textSize(100);
    noStroke();

    // Red shadow
    fill("#650000");
    text("YOU SURVIVED", 323, 120);

    // Main title
    fill("#ffc8e3");
    text("YOU SURVIVED", 320, 117);

    // Subtitle shadow
    textSize(50);
    fill("#650000");
    text("FOR NOW...", 323, 250);

    // Subtitle
    textSize(50);
    fill("#ffc8e3");
    text("FOR NOW...", 320, 247);

    pop();
}

/**
 * Displays Level 2
 */
function drawLevel2Screen() {

    // Timer countdown
    if (memorizing === true) {
        timer = 10 - (millis() - startTime) / 1000;

        if (timer <= 0) {
            timer = 0;
            memorizing = false;

            // Loading screen
            showingLoadingScreen = true;
            loadingStartTime = millis();
        }
    }

    // Show black screen for 3 seconds
    if (showingLoadingScreen === true) {
        drawLoadingScreen();

        if (millis() - loadingStartTime >= loadingDuration * 1000) {
            showingLoadingScreen = false;
            mirrorChanged = true;
        }

        return;
    }

    // Make entity appear and disappear
    if (mirrorChanged === true) {

        // Make entity disappear
        if (entityVisible === true && millis() - entityTimer > 1000) {
            entityVisible = false;
            entityTimer = millis();
        }

        // Make entity appear
        if (entityVisible === false && entityAppearances < 5 && millis() - entityTimer > 2000) {

            entityX2 = random(0, 400);
            entityY2 = random(0, 300);

            entitySize2 = entitySize2 + 100;

            entityVisible = true;
            entityAppearances = entityAppearances + 1;

            entityTimer = millis();
        }
    }

    // Room background
    image(roomBackground, 0, 0, 640, 600);


    // Objects

    // Lamp
    image(lampImage, 210, 90, 200, 250);

    // Dresser
    image(dresserImage, 170, 120, 400, 400);

    // Mirror
    if (mirrorChanged === true) {
        image(corruptedMirrorImage, 400, 50, 370, 500);
    }
    else {
        image(mirrorImage, 400, 50, 370, 500);
    }

    // Rocking chair
    image(rockingChairImage, -70, 180, 400, 450);

    // Stuffed bunny
    if (bunnyVisible === true) {
        image(bunnyImage, 300, 350, 210, 240);
    }

    // Make entity appear
    if (entityVisible === true) {
        image(entityImage, entityX2, entityY2, entitySize2, entitySize2);
    }

    // Timer display

    push();

    textFont("Chiller");
    textSize(50);
    textAlign(CENTER, CENTER);
    noStroke();

    // Red shadow
    fill("#650000");
    text(ceil(timer), 583, 43);

    // Pink timer
    fill("#ffc8e3");
    text(ceil(timer), 580, 40);

    pop();


    // Display health
    drawHealth();


}

/**
 * Displays Level 3
 */
function drawLevel3Screen() {

    // Timer countdown
    if (memorizing === true) {
        timer = 10 - (millis() - startTime) / 1000;

        if (timer <= 0) {
            timer = 0;
            memorizing = false;

            // Loading screen
            showingLoadingScreen = true;
            loadingStartTime = millis();
        }
    }

    // Show black screen for 3 seconds
    if (showingLoadingScreen === true) {
        drawLoadingScreen();

        if (millis() - loadingStartTime >= loadingDuration * 1000) {
            showingLoadingScreen = false;
        }

        return;
    }

    // Room background
    image(roomBackground, 0, 0, 640, 600);

    // Objects and entity

    if (memorizing === true) {

        // Lamp
        image(lampImage, 210, 90, 200, 250);

        // Dresser
        image(dresserImage, 170, 120, 400, 400);

        // Mirror
        image(mirrorImage, 400, 50, 370, 500);

        // Rocking chair
        image(rockingChairImage, -70, 180, 400, 450);

        // Stuffed bunny
        image(bunnyImage, 300, 350, 210, 240);
    }

    // Show entity after memorization and loading
    else {

        // Entity in the middle of the room
        image(entityImage, 170, 100 + sin(frameCount) * 15, 300, 400);
    }

    // Timer display

    push();

    textFont("Chiller");
    textSize(50);
    textAlign(CENTER, CENTER);
    noStroke();

    // Red shadow
    fill("#650000");
    text(ceil(timer), 583, 43);

    // Pink timer
    fill("#ffc8e3");
    text(ceil(timer), 580, 40);

    pop();

    // Display health
    drawHealth();

    // Display ending dialogue
    if (showingEndingDialogue === true) {
        drawEndingDialogue();
    }
}

/**
 * Displays the ending dialogue box
 */
function drawEndingDialogue() {

    // Dialogue box background
    push();

    fill("#170b10");
    stroke("#8e2142");
    strokeWeight(2);
    rect(30, 440, 580, 120);

    // Dialogue text
    textFont("Chiller");
    textSize(35);
    textAlign(LEFT, CENTER);
    noStroke();
    fill("#ffd4c8");

    // First message
    if (endingDialogueNumber === 0) {
        text("You weren't supposed to escape...", 55, 500);
    }

    // Second message
    else if (endingDialogueNumber === 1) {
        text("Everyone leaves me...", 55, 500);
    }

    // Third message
    else if (endingDialogueNumber === 2) {

        textAlign(CENTER, CENTER);
        textSize(65);
        fill("#d20606");
        text("DONT LEAVE ME...", 320, 500);
    }

    pop();
}

/**
 * Displays the final ending screen
 */
function drawEndingScreen() {

    // Black background
    background("#000000");

    // Display the massive entity
    image(entityImage, -100, -100, 850, 800);

    // Ending title
    push();

    textFont("Chiller");
    textAlign(CENTER, CENTER);
    textSize(70);
    noStroke();

    // Red shadow
    fill("#650000");
    text("IT ABSORBED YOU", 323, 120);

    // Main text
    fill("#ffc8e3");
    text("IT ABSORBED YOU", 320, 117);

    pop();

    // Play again button
    push();

    rectMode(CENTER);
    strokeWeight(2);
    stroke("#ffc8e3");
    fill("#3f0101");
    rect(320, 500, 180, 60);

    textFont("Chiller");
    textAlign(CENTER, CENTER);
    textSize(30);
    noStroke();
    fill("#ffc8e3");
    text("PLAY AGAIN", 320, 505);

    pop();
}

/**
 * Displays the next button
 */
function drawNextButton() {

    push();

    rectMode(CENTER);
    strokeWeight(2);
    stroke("#ffc8e3");
    fill("#3f0101");
    rect(320, 370, 140, 55);

    textAlign(CENTER, CENTER);
    textFont("Chiller");
    textSize(40);
    noStroke();
    fill("#ffc8e3");
    text("NEXT", 320, 375);

    pop();
}

/**
 * Restarts the current level
 */
function retryGame() {

    // Reset game over state
    gameOver = false;

    // Restore player health
    health = [true, true, true];

    // Reset the bunny
    bunnyVisible = true;

    // Restart timer
    timer = 10;
    startTime = millis();
    memorizing = true;

    // Loading screen
    showingLoadingScreen = false;
    loadingStartTime = 0;

    // Reset Level 1 entity
    entityX = -180;
    entityMoving = false;

    // Reset Level 2 mirror
    mirrorChanged = false;

    // Reset Level 2 entity
    entityAppearances = 0;
    entityVisible = false;
    entityX2 = 0;
    entityY2 = 0;
    entitySize2 = 150;
    entityTimer = millis();
}

/**
 * Drawing background images and furniture images
 */
function draw() {

    // Game over screen
    if (gameOver === true) {
        drawGameOverScreen();
    }

    // Title screen
    else if (currentScreen === "title") {
        image(roomBackground, 0, 0, 640, 600);
        drawTitle();
        drawPlayButton();
        drawInstructionsButton();
    }

    // Instructions screen
    else if (currentScreen === "instructions") {
        image(instructionsBackground, 0, 0, 640, 600);
        drawInstructionsScreen();
    }

    // Level selection screen
    else if (currentScreen === "levels") {
        image(instructionsBackground, 0, 0, 640, 600);
        drawLevelSelectionScreen();
    }

    // Level 1 screen
    else if (currentScreen === "level1") {
        drawLevel1Screen();
    }

    // Next level screen
    else if (currentScreen === "nextLevel") {
        drawNextLevelScreen();
        drawNextButton();
    }

    // Level 2 screen
    else if (currentScreen === "level2") {
        drawLevel2Screen();
    }

    // Level 3 screen
    else if (currentScreen === "level3") {
        drawLevel3Screen();
    }

    // Ending screen
    else if (currentScreen === "ending") {
        drawEndingScreen();
    }
}

/**
 * Displays a black loading screen
 */
function drawLoadingScreen() {

    // Black background
    background("#000000");
}

/**
 * Checks if the mouse is pressed
 */
function mousePressed() {

    // Instructions button
    if (currentScreen === "title" &&
        mouseX > 225 && mouseX < 415 &&
        mouseY > 225 && mouseY < 275) {

        currentScreen = "instructions";
    }

    // Play button
    else if (currentScreen === "title" &&
        mouseX > 250 && mouseX < 390 &&
        mouseY > 310 && mouseY < 370) {

        currentScreen = "levels";
    }

    // Back buttons

    // Instruction screen
    else if (currentScreen === "instructions" &&
        mouseX > 65 && mouseX < 135 &&
        mouseY > 480 && mouseY < 520) {

        currentScreen = "title";
    }

    // Back button on level selection
    else if (currentScreen === "levels" &&
        mouseX > 65 && mouseX < 135 &&
        mouseY > 480 && mouseY < 520) {

        currentScreen = "title";
    }

    // Next button
    else if (currentScreen === "nextLevel" &&
        mouseX > 250 && mouseX < 390 &&
        mouseY > 342 && mouseY < 398) {

        currentScreen = nextLevel;

        // Restart timer
        timer = 10;
        startTime = millis();
        memorizing = true;

        // Reset bunny
        bunnyVisible = true;
    }

    // Level 1 button
    else if (currentScreen === "levels" &&
        mouseX > level1X - levelSize / 2 &&
        mouseX < level1X + levelSize / 2 &&
        mouseY > levelY - levelSize / 2 &&
        mouseY < levelY + levelSize / 2) {

        currentScreen = "level1";

        timer = 10;
        startTime = millis();
        memorizing = true;
    }

    // Level 2 button
    else if (currentScreen === "levels" &&
        mouseX > level2X - levelSize / 2 &&
        mouseX < level2X + levelSize / 2 &&
        mouseY > levelY - levelSize / 2 &&
        mouseY < levelY + levelSize / 2) {

        currentScreen = "level2";

        timer = 10;
        startTime = millis();
        memorizing = true;

        bunnyVisible = true;
        health = [true, true, true];

        showingLoadingScreen = false;
        mirrorChanged = false;
        gameOver = false;

        // Reset Level 2 entity
        entityAppearances = 0;
        entityVisible = false;
        entitySize2 = 150;
        entityTimer = millis();
    }

    // Level 3 button

    else if (currentScreen === "levels" &&
        mouseX > level3X - levelSize / 2 &&
        mouseX < level3X + levelSize / 2 &&
        mouseY > levelY - levelSize / 2 &&
        mouseY < levelY + levelSize / 2) {

        currentScreen = "level3";

        timer = 10;
        startTime = millis();
        memorizing = true;

        bunnyVisible = true;
        health = [true, true, true];

        gameOver = false;
    }

    // Click the corrupted mirror in Level 2
    else if (currentScreen === "level2" &&
        memorizing === false &&
        mirrorChanged === true &&
        gameOver === false) {

        // Correct click: clicked the mirror
        if (mouseX > 490 && mouseX < 640 &&
            mouseY > 140 && mouseY < 550) {

            // Set the next level
            nextLevel = "level3";

            currentScreen = "nextLevel";
        }

        // Incorrect click: clicked somewhere else
        else {

            // Remove one heart
            for (let i = 0; i < health.length; i++) {

                if (health[i] === true) {
                    health[i] = false;
                    break;
                }
            }

            // Count remaining hearts
            let heartsLeft = 0;

            for (let i = 0; i < health.length; i++) {

                if (health[i] === true) {
                    heartsLeft++;
                }
            }

            // Game over when all hearts are gone
            if (heartsLeft === 0) {
                gameOver = true;
            }
        }
    }

    // Click the dialogue box to show the next message
    else if (currentScreen === "level3" &&
        showingEndingDialogue === true &&
        mouseX > 30 && mouseX < 610 &&
        mouseY > 440 && mouseY < 560) {

        // Move to the next message
        if (endingDialogueNumber < 2) {
            endingDialogueNumber = endingDialogueNumber + 1;
        }

        // Show the final ending screen
        else {
            showingEndingDialogue = false;
            currentScreen = "ending";
        }
    }

    // Click the dialogue box to show ending
    else if (currentScreen === "level3" &&
        showingEndingDialogue === true &&
        mouseX > 30 && mouseX < 610 &&
        mouseY > 440 && mouseY < 560) {

        endingDialogueNumber = endingDialogueNumber + 1;
    }

    // Retry button on game over screen
    else if ((currentScreen === "level1" || currentScreen === "level2") &&
        gameOver === true &&
        mouseX > 250 && mouseX < 390 &&
        mouseY > 332 && mouseY < 388) {

        retryGame();
    }

    // Click the entity in Level 3
    else if (currentScreen === "level3" &&
        memorizing === false &&
        showingEndingDialogue === false &&
        gameOver === false) {

        // Check if the player clicked the entity
        if (mouseX > 170 && mouseX < 470 &&
            mouseY > 100 && mouseY < 500) {

            showingEndingDialogue = true;
        }
    }

    // Click the dialogue box to show the next message
    else if (currentScreen === "level3" &&
        showingEndingDialogue === true &&
        mouseX > 30 && mouseX < 610 &&
        mouseY > 440 && mouseY < 560) {

        endingDialogueNumber = endingDialogueNumber + 1;
    }

    // Play Again button on ending screen
    else if (currentScreen === "ending" &&
        mouseX > 230 && mouseX < 410 &&
        mouseY > 470 && mouseY < 530) {

        currentScreen = "title";
    }

    // Find the missing bunny
    else if (currentScreen === "level1" &&
        memorizing === false &&
        bunnyVisible === false) {

        // Correct click: clicked where the bunny disappeared
        if (mouseX > 300 && mouseX < 510 &&
            mouseY > 350 && mouseY < 590) {

            // Set the next level
            nextLevel = "level2";

            currentScreen = "nextLevel";
        }

        // If the player clicks outside the bunny
        else {

            // Remove one heart
            for (let i = 0; i < health.length; i++) {

                if (health[i] === true) {
                    health[i] = false;
                    break;
                }
            }

            // Count remaining hearts
            let heartsLeft = 0;

            for (let i = 0; i < health.length; i++) {

                if (health[i] === true) {
                    heartsLeft++;
                }
            }

            // Game over when all hearts are gone
            if (heartsLeft === 0) {
                gameOver = true;
            }
        }
    }
}  