
// Task 1: Create movie "shelves"
const movieShelf = [
    ["Planes, Trains, and Automobiles", "Iron Man", "Catch Me If You Can"],
    ["Good Will Hunting", "Paddington", "Logan"],
    ["Avenger's Endgame", "A Quiet Place", "When Harry Met Sally"]
];

// Task 2: Access and log all movies
console.log("\nAll Movies Accessed Directly:")
console.log(movieShelf[0][0]);
console.log(movieShelf[0][1]);
console.log(movieShelf[0][2]);
console.log(movieShelf[1][0]);
console.log(movieShelf[1][1]);
console.log(movieShelf[1][2]);
console.log(movieShelf[2][0]);
console.log(movieShelf[2][1]);
console.log(movieShelf[2][2]);

// Task 3: Dynamically access and log all movies
console.log("\nAll Movies Accessed Dynamically:")
for (let row = 0; row < movieShelf.length; row++) {
    for (let item = 0; item < movieShelf[0].length; item++) {
        console.log(movieShelf[row][item]);
    }
}

// Task 4: Dynamically access and log all movies on the second shelf
console.log("\nAll Movies On The Second Shelf Accessed Dynamically:")
for (let item = 0; item < movieShelf[1].length; item++) console.log(movieShelf[1][item]);