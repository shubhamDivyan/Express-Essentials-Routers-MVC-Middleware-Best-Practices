const fs = require('fs')
const path = require('path');

const DB_PATH = path.join(__dirname, '../db.json');

//read todos
function readTodos(){
    if(!fs.existsSync(DB_PATH)) return [];

    const data = fs.readFileSync(DB_PATH,'utf-8') || '[]'

    try {
        return JSON.parse(data)
    } catch (error) {
        return [];
    }
}

function writeTodos(todos){
    fs.writeFileSync(DB_PATH,JSON.stringify(todos,null,2))
}

module.exports = {readTodos,writeTodos};






