//ES6 Destructuring
const user = {
    id: 1,
    userName: "Megha",
    email: "megha@gmail.com",
    address:{
        city: "Bengaluru"
    }
};

//Object destructuring

const{ userName, email} = user;

console.log("Name:", userName);
console.log("Email:", email);

//Array destructuring
const colors = ["Red", "Blue", "Green"];

const[first, second, third] = colors;

console.log(first, second, third);

//Spread Operator

const originalUsers = ["Megha", "Tanvi"];
const newUsers = [...originalUsers, "Kumar"];

console.log("Updated Users: ", newUsers);

//Objext spread

const updatedUser ={
    ...user,
    age:25
};
console.log(updatedUser);

//promise

const myPromise = new Promise((resolve, reject) => {
    const sucess = true;
    setTimeout(()=>{
        if(sucess){
            resolve("Promise completed sucessfully");
        }
        else{
            reject("Promise failed");
        }
    }, 1000);
});

myPromise
    .then(result => console.log(result))
    .catch(error =>console.error(error))
    .finally(() => console.log("Promised fininshed"));

//fetching users using Async/Await

async function fetchUsers(){
    try {
        console.log("fetching users...");

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );
        if(!response.ok){
            throw new Error(`HTTP Error: ${response.status}`);

        }

        const users = await response.json();

        console.log("Users fetch successfully");

        //destructuring 
        const userList = users.map(({id, name, email}) => ({
            id,
            name,
            email
        }));
        console.log("User List:", userList);
        return userList;

    }
    catch (error){
        console.error("Error Fetching users: ", error.message);

    }
    finally{
        console.log("Fetch operation completed");

    }
}

//call function
fetchUsers();