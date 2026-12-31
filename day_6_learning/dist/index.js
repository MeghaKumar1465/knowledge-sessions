"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// promise 
function checkStatus() {
    return new Promise((resolve, reject) => {
        const success = true;
        if (success) {
            resolve("Promise executed successfully");
        }
        else {
            reject(new Error("Promise failed"));
        }
    });
}
// fetch users using async/await
async function fetchUsers() {
    try {
        console.log("Fetching users...");
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        const users = await response.json();
        console.log("Users fetched successfully!");
        return users;
    }
    catch (error) {
        if (error instanceof Error) {
            console.error("Error: ", error.message);
        }
        else {
            console.error("Unknown error occured");
        }
        throw error;
    }
}
//dispalying users using destructuring
function dispalyUsers(users) {
    console.log("\n--- USER DETAILS ---");
    users.forEach((user) => {
        const { id, name, email, username } = user;
        console.log({
            id,
            name,
            email,
            username
        });
    });
}
//spread operator 
function updateUser(users) {
    if (users.length == 0) {
        return;
    }
    const firstUser = users[0];
    const updatedUser = {
        ...firstUser,
        name: "Updated user"
    };
    console.log("\n--- Updated User ---");
    console.log(updatedUser);
}
// Array destructuring
function displayFirstTwoUsers(users) {
    const [firstUser, secondUser] = users;
    console.log("\n --- First Two Users ---");
    if (firstUser) {
        console.log(firstUser.name);
    }
    if (secondUser) {
        console.log(secondUser.name);
    }
}
//main function
async function main() {
    checkStatus()
        .then((message) => {
        console.log(message);
    })
        .catch((error) => {
        console.error("Promise error: ", error);
    });
    try {
        const users = await fetchUsers();
        dispalyUsers(users);
        updateUser(users);
        displayFirstTwoUsers(users);
    }
    catch (error) {
        console.log("Unable to complete user operation");
    }
}
main();
