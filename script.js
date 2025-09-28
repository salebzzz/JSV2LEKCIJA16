/**
 *
 * Izlistati 9 recepta
 * ispisati u HTML-u
 * Sortirati po imenu (title) po abecednom redu
 */

let recipeHolder = document.getElementById("recipes");
let tagsHolder = document.getElementById("tagsHolder");

let params = new URLSearchParams(window.location.search);
let category = params.get('category');

console.log(category);

if(category === null) {
    fetch("https://dummyjson.com/recipes?limit=9&sortBy=name&order=asc")
        .then(response => response.json())
        .then(function(data) {
            for(let recipe of data.recipes) {
                appendCookingRecipe(recipe);
            }
        });
} else {
    let apiUrl = "https://dummyjson.com/recipes/tag/"+category;

    fetch(apiUrl).then(response => response.json())
        .then(function(data) {
            recipeHolder.innerHTML = "";
            for (let recipe of data.recipes) {
                appendCookingRecipe(recipe);
            }

        })
}

fetch("https://dummyjson.com/recipes?limit=9&sortBy=name&order=asc")
    .then(response => response.json())
    .then(function(data) {
        for (let recipe of data.recipes) {
                appendCookingRecipe(recipe);

            }

        });

fetch("https://dummyjson.com/recipes/tags")
    .then(response => response.json())
    .then(function(data) {
         for(let tag of data) {
             let tagElement = document.createElement("option");
             tagElement.innerText = tag;
             tagElement.value = tag;
             tagsHolder.append(tagElement);
         }
})

 tagsHolder.addEventListener("change", function(){
     let apiUrl = "https://dummyjson.com/recipes/tag/"+this.value;

     fetch(apiUrl).then(response => response.json())
         .then(function(data) {
             recipeHolder.innerHTML = "";
             for (let recipe of data.recipes) {
                 appendCookingRecipe(recipe);
             }

         })
 });

function appendCookingRecipe(recipe) {

    let cookingInstructions = buildInstructionsElement(recipe.instructions);


    let singleRecipe = document.createElement("div");

    let recipeTitle = document.createElement("h1");
    recipeTitle.innerText = recipe.name;


    let recipeCuisine = document.createElement("p");
    recipeCuisine.innerText = recipe.cuisine;

    let permaLinkElement = document.createElement("a");
    permaLinkElement.innerText = "Show recipe";
    permaLinkElement.href = "permalink.html?id="+recipe.id;


    singleRecipe.append(recipeTitle, recipeCuisine, cookingInstructions,  permaLinkElement);

    recipeHolder.append(singleRecipe);
}

function buildInstructionsElement(instructions) {
    let recipeInstructions = document.createElement("ul");

    for(let instruction of instructions) {
        let instructionElem = document.createElement("li");
        instructionElem.innerText = instruction;

        recipeInstructions.append(instructionElem);
    }

    return recipeInstructions;
}
