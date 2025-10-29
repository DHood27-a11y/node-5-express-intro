// ---------------------------------
// Boilerplate Code to Set Up Server for Express.js (this will be standard for most code using express)
// --------------------------
// -------
//import statement goes first, here we are importing all node modules
import express from "express"; //express is the framework that lets us build web servers

//Creating an instance of express so we can use all of its methods, functions, and properties.
const app = express();

//Defining the port number, the port is what the server listens to to receive data from the front end. Think of this like a radio channel/frequency. 3000 is the default number for development/testing.
const port = 3000;

// Next we need to declare that this server will be receiving and responding to requests in JSON (this is a method)
app.use(express.json());

//Next we need to turn on our server so it can listen for request and respond to them at the port number
//this method takes in 2 parameters: the port nummber and a function (this function is to say this server is on and listening)
//in our console log we passed in our created port variable as the paramter to specify the actual port number
app.listen(port, () => {
  console.log(`The server is listening on port: ${port}`);
});

// ---------------------------------
// Helper Functions
// ---------------------------------

// ---------------------------------
// Our very first API Endpoints
// ---------------------------------
//whenever we make an endpoint we want to call our app function

//today we are handling GET request so we will do app.get().
//this will take in 2 parameters: the endpoint-URL path that server listens to, and the callback function- what we do when we receive a request at this endpoint
//the callback function will always take in 2 parameters: req-request and res-response. Both are objects.
//Request-what the user is asking for, Response- what we are sending back to the user
// "/"= base url
//res.send("message you want to send") will be what it sent back to the user
//then we want to run node and file name(index.js) to confirm port is ready and listening
//in the browser you would run localhost:3000 and in PostMan http://localhost:3000

//you get to define endpoint in API
app.get("/", (req, res) => {
  res.send("Hello World!");
});

//you get to define endpoint in API. Example:
//Before you can test a different one you will need to reset the server (ctrl + c in terminal)
//be sure to RESTART server before trying to connect by using node(file name) again
app.get("/say-good-morning", (req, res) => {
  res.send("Good morning!");
});

//this will be a DYNAMIC endpoint/parameter
//trick to automatically restart server: node --watch filename (tells node to watch for updates in code and then restart server)
//http://localHost:3000/get-user/Deja -> Hello, Deja!, Deja would be our :userName parameter and express.js tells the server this information.
//we define this in the url path after endpoint, add : and param name
//Example - :userName
app.get("/get-user/:userName", (req, res) => {
  //here we passed in req and added params and then the name of the parameter(in this case userName)
  const userName = req.params.userName;
  //the res.send() method sends back text/string as a response
  //we replaced our name with the created param from url path (:userName)
  res.send(`Hello, ${userName}!`);
});

//Next example:
//for this one we have 2 parameters: protein, and numTacos
// we did two separate requests because there are 2 tacos, in the browser dont use the colon and it should go in the same order as in send request. localhost:3000/order-tacos/numTacos/protein
app.get("/order-tacos/:numTacos/:protein", (req, res) => {
  const protein = req.params.protein;
  const numTacos = req.params.numTacos;

  res.send(`Thanks for your order! You order ${numTacos} ${protein} tacos!`);
});

// --------------------------------
// 🚀 LEVEL 1 CHALLENGES
// --------------------------------

// 1. 🏆 Add a /goodbye endpoint that responds with "Goodbye, see you later!"
app.get("/goodbye/:goodbye", (req, res) => {
  const sayGoodbye = req.params.goodbye;

  res.send(`${sayGoodbye}, see you later!`);
});

// 2. 🏆 Add a /happy-birthday endpoint that responds with "Happy birthday!!!"
app.get("/happy-birthday/:birthday", (req, res) => {
  const birthdayMessage = req.params.birthday;

  res.send(`Happy ${birthdayMessage}!!!`);
});
// --------------------------------
// 🚀 LEVEL 2 CHALLENGES — ADDING DYNAMIC PARAMETERS
// --------------------------------

// 1. 🏆 Add a /happy-birthday/:name endpoint says "Happy birthday, [name]!!!"
app.get("/happy-birthday/:birthday/:name", (req, res) => {
  const birthDay = req.params.birthday;
  const name = req.params.name;

  res.send(`Happy ${birthDay}, ${name}!!!`);
});
// 2. 🏆 Add a /say-hello/:name/:language endpoint that says hello in multiple languages. Examples:
//      - If language = "English", respond with "Hello, [name]!"
//      - If language = "Spanish", respond with "Hola, [name]!"
//      - If language = "Vietnamese", respond with "Xin chao, [name]!"
//      - If language = "Turkish", respond with "Merhaba, [name]!"
//      - Add as many languages as you want!
//      - Otherwise, respond with "Language not supported.""

app.get("/say-hello/:name/:language", (req, res) => {
  const name = req.params.name;
  const language = req.params.language;

  let greetingMessage = "";

  if (language === "English") {
    greetingMessage = `Hello, ${name}!`;
  } else if (language === "Spanish") {
    greetingMessage = `Hola, ${name}!`;
  } else if (language === "Vietnamese") {
    greetingMessage = `Xin chao, ${name}!`;
  } else if (language === "Turkish") {
    greetingMessage = `Merhaba ${name}!`;
  } else {
    greetingMessage = `Language not supported`;
  }

  res.send(`${greetingMessage}`);
});

// --------------------------------
// 🚀 LEVEL 3 CHALLENGES — EVEN MORE DYNAMIC PARAMETERS
// --------------------------------

// 1. 🏆 Add a /calculate-dog-years/:dogName/:humanYears endpoint that calculates a dog's age in dog years. Refer to your dogAgeCalculator.js file.

// 2. 🏆 Add a /calculate-tip/:bill/:tipPercentage/:numGuests endpoint that calculates the amount each guests owes. Refer to your tipCalculator.js file.

// --------------------------------
// LEVEL 4 CHALLENGES — USING THE FILE SYSTEM MODULE
// --------------------------------

// 1. 🏆 Add a /get-birthstone/:month endpoint that tells the user the birthstone for the inputted month using the fs module. Use the birthstones-data.json file in this folder.

// 2. 🏆 Add a /get-all-pizza-orders endpoint that responds with the array of pizza orders. Use the pizza-orders-data.json file in this folder.

// 3. 🏆 Add a /get-one-pizza-order/:index endpoint that responds with the specified pizza order.

// --------------------------------
// 🚀 LEVEL 5 CHALLENGES — USING THIRD-PARTY MODULES
// --------------------------------

// 1. 🏆 Add a /is-leap-year/:year endpoint that responds with whether the specified year is a leap year. Use the moment third-party node module and refer to your leap-year.js file.

// 2. 🏆 Add a /get-signs/:month/:day/:year endpoint that responds with the user's astrological and zodiac signs based on their inputted birthday. Use the horoscope third-party node module and refer to your sign-finder.js file.
