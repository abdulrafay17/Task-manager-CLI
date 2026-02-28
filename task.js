#!/usr/bin/env node
// Shebang line: allows this file to run as a CLI tool in Node.js
// Yeh line file ko command line se executable banati hai

import fs from 'node:fs'
// Importing built-in File System module to read/write/delete files
// File system module use ho raha hai file operations ke liye

import runDonut from './donut.js'
// Importing custom donut function
// Apna custom donut animation function import kiya gaya hai


// CLI arguments
// Command line arguments ko capture kar rahe hain
const action = process.argv[2] 
// Action define karta hai konsa command run hoga (create, read, add etc)

const fileName = process.argv[3] + '.json'
// File name user se le kar .json extension attach kar rahe hain

console.log(fileName)
// Debug purpose ke liye filename print ho raha hai

let title = process.argv[4]
// Title argument capture kar rahe hain


const task = []
// Empty array jo sub-tasks store karega

if (process.argv.length > 4) {
    // Agar extra arguments hain to unko sub-task samjha jayega
    for (let i = 5; i < process.argv.length; i++) {
        task.push(process.argv[i])
        // Har additional argument ko task array mein push kar rahe hain
    }
}


// Default task object
// Initial task structure define kiya gaya hai
const taskObject = [{
    id: 1, 
    // Default ID 1

    title: title,
    // Title jo CLI se aya

    task: task
    // Sub-task array
}]


// Action switch
// Action ke base par different operations perform honge
try {
    switch (action) {

        case 'create':
            // New JSON file create karta hai

            if (!taskObject[0].title) {
                // Title required hai file create karne ke liye
                throw new Error('Please Provide title to create a file.')
            }

            fs.writeFileSync(fileName, JSON.stringify(taskObject))
            // File create karke JSON format mein data save kar diya

            console.log("File created")
            break;


        case 'read':
            // Existing file read karta hai

            if (!fs.existsSync(fileName)) 
                throw new Error("File does not exist!")

            const readFile = fs.readFileSync(fileName, 'utf-8')
            // File ko read kiya as string

            const actualFileData = JSON.parse(readFile)
            // String ko JSON object mein convert kiya

            console.log(actualFileData)
            break;


        case 'add':
            // Existing file mein naya task add karta hai

            let tasks = []

            if (fs.existsSync(fileName)) {
                const fileData = fs.readFileSync(fileName, 'utf-8')
                tasks = JSON.parse(fileData)
                // Purane tasks load kiye
            } 
            else 
                throw new Error('File does not exist!. Use Command Create to make a file')

            if (!Array.isArray(tasks)) tasks = [tasks]
            // Safety check agar data array na ho

            let id = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1
            // Last ID ke base par next ID generate ki

            const newTask = { id, title: title || 'untitled', task }
            // New task object banaya

            tasks.push(newTask)
            // Array mein push kiya

            fs.writeFileSync(fileName, JSON.stringify(tasks, null, 2))
            // Updated data file mein save kiya

            console.log("New task added")
            break;


        case 'add task':
            // Specific task ke andar sub-task add karta hai

            if (!fs.existsSync(fileName)) 
                throw new Error("File does not exist!");

            const addTask_id = Number(process.argv[5]);
            // Target task ka ID

            if (!addTask_id) 
                throw new Error("Please provide a valid task ID!");

            let addTaskIn_task = JSON.parse(fs.readFileSync(fileName, 'utf-8'));
            // File ka data load kiya

            const targetTask = addTaskIn_task.find(t => t.id === addTask_id);
            // Specific ID wala task find kiya

            if (!targetTask) 
                throw new Error(`No task found with ID ${addTask_id}`);
            
            targetTask.task.push(title);
            // Sub-task add kiya target task ke andar

            fs.writeFileSync(fileName, JSON.stringify(addTaskIn_task, null, 2));
            // File update karke save ki

            console.log(`Added "${title}" to task ID ${addTask_id}`);
            break;


        case 'delete':
            // Complete file delete karta hai

            if (!fs.existsSync(fileName)) 
                throw new Error("File not found to delete!")

            fs.unlinkSync(fileName)
            // File remove kar di

            console.log('File deleted Successfully')
            break;


        case 'delete task':
            // Specific task delete karta hai by ID

            const delete_id = Number(process.argv[4])

            if (!delete_id) 
                throw new Error("Please provide valid task ID!")

            let All_tasks = []

            if (fs.existsSync(fileName)) {
                const fileData = fs.readFileSync(fileName, 'utf-8')
                All_tasks = JSON.parse(fileData)
                // Saare tasks load kiye
            } 
            else 
                throw new Error("File does not exist!")

            const updatedTask = All_tasks.filter(t => t.id !== delete_id)
            // ID match karne wala task remove kiya

            fs.writeFileSync(fileName, JSON.stringify(updatedTask, null, 2))
            // Updated array save ki

            console.log(`Task with ID ${delete_id} deleted`)
            break;


        case 'donut':
            // Donut animation run karta hai
            runDonut()
            break


        default:
            // Agar invalid command ho
            throw new Error("Invalid command! Use create, read, add, delete, delete task, or donut.")
    }

} catch (err) {
    // Error handling block
    console.error("Error:", err.message)
}