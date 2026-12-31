// user interface
interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
}

// promise 

function checkStatus(): Promise<string> {
    return new Promise((resolve, reject) => {
        const success = true;

        if(success){
            resolve("Promise executed successfully");
        }
        else{
            reject(new Error ("Promise failed"));
        }
    });
}

// fetch users using async/await

async function fetchUsers(): Promise<User[]>{

    try{
        console.log("Fetching users...");
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if(!response.ok){
        throw new Error(`HTTP Error: ${response.status}`);
    }
    const users = await response.json() as User[];
    console.log("Users fetched successfully!");

    return users;
    }
    catch (error: unknown){
        if (error instanceof Error){
            console.error("Error: ", error.message);
        }
        else {
            console.error("Unknown error occured");
        }
        throw error;
    }
    
}

//dispalying users using destructuring

function dispalyUsers(users: User[]): void {
    console.log("\n--- USER DETAILS ---");
    users.forEach((user: User) => {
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

function updateUser(users: User[]): void{
    if(users.length == 0){
        return;
    }
    const firstUser = users[0];

    const updatedUser: User = {
        ...firstUser,
        name: "Updated user"
    };

    console.log("\n--- Updated User ---");
    console.log(updatedUser);

}

// Array destructuring
function displayFirstTwoUsers(users: User[]): void {

    const [firstUser, secondUser] = users;

    console.log("\n --- First Two Users ---");
    if(firstUser){
        console.log(firstUser.name);
    }
    if(secondUser){
        console.log(secondUser.name);
    }
}

//main function

async function main(): Promise<void> {

    checkStatus()
    .then((message: string) => {
        console.log(message);
    })
    .catch((error: unknown) => {
        console.error("Promise error: ", error);
    });
    try{
        const users: User[] = await fetchUsers();

        dispalyUsers(users);

        updateUser(users);

        displayFirstTwoUsers(users);

    }
    catch (error: unknown) {
        console.log("Unable to complete user operation");
    }
}
 main();