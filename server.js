// Express Server Entry Point
const express = require('express');
const { loadTasks, loadUsers, saveTasks, saveUsers } = require('./bouns');


const app = express();
const PORT = 6060;

// Local Database
const tasks = [];
const users = [];
const fs = require('fs');


loadTasks(tasks, "data/tasks.json");
loadUsers(users, "data/users.json");

// Middleware
app.use(express.json());

// Routes
app.get('/api/tasks', (req, res) => {
    // should get all tasks from tasks array
    if (fs.existsSync("data/tasks.json")) {
        const data = fs.readFileSync("data/tasks.json");
        file = JSON.parse(data);
        return res.send(file);
    }

});

app.get('/api/tasks/search', (req, res) => {

    // query string should contain keyword and we should search in tasks array using this keyword
    // If the keyword exists on title or description we should respond with this task
    let keyword = req.query.keyword;
    if (!loadTasks(keyword, "./data/tasks.json")) {
        return res.send("not found");
    }
    return res.send(loadTasks(keyword, "./data/tasks.json"));

});


app.post('/api/tasks', (req, res) => {
    // body should contain these info title, description, priority(high, low, medium)

    // KEEP THIS CODE AFTER ADDING TASK TO TASKS ARRAY
    let title = req.body.title;
    let description = req.body.description;
    let priority = req.body.priority;
    let file;
    if (!title || !description || !priority) {
        return res.send("Error");
    }
    if (fs.existsSync("data/tasks.json")) {
        const data = fs.readFileSync("data/tasks.json");
        file = JSON.parse(data);
    }
    for (let user of file) {
        if (user.title === title) {
            return res.send("This task found.");
        }

    }
    tasks.push({ title, description, priority });
    saveTasks(tasks, "data/tasks.json");
    return res.send("successfully.");

});

app.get("/profile", (req, res) => {
    // we get query string from req and search user in users array
    let user = req.query.user;
    if (!loadUsers(user, "data/users.json")) {
        return res.send("not found")

    }
    return res.send(loadUsers(user, "data/users.json"));
});


app.post("/register", (req, res) => {
    // body should contain these info username, email, password
    let username = req.body.username;
    let password = req.body.password;
    let email = req.body.email;
    let file;
    if (!username || !password || !email) {
        return res.send("Error");
    }
    if (fs.existsSync("data/users.json")) {
        const data = fs.readFileSync("data/users.json");
        file = JSON.parse(data);
    }
    for (let user of file) {
        if (user.username === username || user.email === email) {
            return res.send("This user exists.");
        }

    }
    users.push({ username, email, password });
    saveUsers(users, "data/users.json");
    return res.send("successfully.");

    // KEEP THIS CODE AFTER ADDING USER TO USERS ARRAY

});

app.post("/login", (req, res) => {
    // body should contain these info username or email, password
    let username = req.body.username;
    let password = req.body.password;
    let email = req.body.email;
    let file;
    if (!username || !password || !email) {
        return res.send("Error");
    }
    if (fs.existsSync("data/users.json")) {
        const data = fs.readFileSync("data/users.json");
        file = JSON.parse(data);
    }

    for (let user of file) {
        if (user.username === username) {
            if (user.email === email) {
                if (user.password === password) {
                    return res.send(`Hello,${username}`)
                } else {
                    return res.send("Error password");
                }
            }
            else {
                return res.send("Error email");
            }
        }


    }
    return res.send("Error Name");

});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
