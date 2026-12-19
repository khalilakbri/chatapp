const socket = io()

const chatForm = document.querySelector("#chatForm")
const chatbox = document.querySelector("#chatbox")
const chatList = document.querySelector("#chatList")
const typing = document.querySelector("#typing")

const username = prompt("Enter your name")
socket.emit("set username",username)

chatForm.addEventListener("submit", (e)=>{
    e.preventDefault()

    const msg = chatbox.value

    socket.emit("chat message",msg)
})

chatbox.addEventListener("keyup",(e)=>{
    socket.emit("typing","typing")
})

socket.on("chat message",data=>{
    const li = document.createElement("li")
    li.textContent = `${data.username}: ${data.message}`
    chatList.appendChild(li)
})

socket.on("typing",(username)=>{
    typing.innerHTML = `${username.username} is typing...`
})