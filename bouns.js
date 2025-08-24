const fs = require('fs');
/**
 * Load users from JSON file
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function loadUsers(user, dbFile) {
    let file;
    if (!user) {
        return res.send("Error");
    }
    if (fs.existsSync("data/users.json")) {
        const data = fs.readFileSync("data/users.json");
        file = JSON.parse(data);
    }
    user = user.toString().toLowerCase();
    for (let users of file) {
        let x = Object.values(users).join(" ").toLowerCase();
        if (x.includes(user)) {
            return (`username: ${users.username} email: ${users.email}`);
        }
    }
    return 0;

}

/**
 * Load tasks from JSON file
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function loadTasks(keyword, dbFile) {
    let file;
    if (!keyword) {
        return res.send("Error");
    }
    if (fs.existsSync(dbFile)) {
        const data = fs.readFileSync(dbFile);
        file = JSON.parse(data);
    }
    keyword = keyword.toString().toLowerCase();
    for (let task of file) {
        let x = Object.values(task).join(" ").toLowerCase();
        if (x.includes(keyword)) {
            return (task);
        }
    }
    return 0;
}

/**
 * Save tasks to JSON file
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function saveTasks(newTasks, dbFile) {
    let tasks = [];
    if (fs.existsSync(dbFile)) {
        const data = fs.readFileSync(dbFile);
        tasks = JSON.parse(data);
    }

    tasks.push(newTasks[0]);

    fs.writeFileSync(dbFile, JSON.stringify(tasks, null, 2));
}

/**
 * Save users to JSON file
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function saveUsers(newUser, dbFile) {
    let users = [];
    if (fs.existsSync(dbFile)) {
        const data = fs.readFileSync(dbFile);
        users = JSON.parse(data);
    }

    users.push(newUser[0]);

    fs.writeFileSync(dbFile, JSON.stringify(users, null, 2));
}

module.exports = {
    loadUsers,
    loadTasks,
    saveTasks,
    saveUsers
};
