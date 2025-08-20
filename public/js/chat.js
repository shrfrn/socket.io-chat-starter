'use strict'

// TODO: Initialize a socket
// TODO: Intercept 'chat-msg' events
// TODO: Intercept 'chat-history' events

function onInit() {
    console.log('Hi')

    // TODO: Prompt user for nickname & save to session storage
    // TODO: Emit a 'join-chat' event towards the server
}

function appendMsg(msg) {
    // TODO: Add the incoming msg to the chat
    window.scrollTo(0, document.body.scrollHeight)
}

function sendMsg(ev) {
    ev.preventDefault()

    // TODO: Emit a 'chat-msg' event towards the server
}

function setTopic() {
    // TODO: Emit a 'join-topic' event towards the server
    
    document.querySelector('.chat').innerHTML = ''
    document.querySelector('.msg-box').focus()
}