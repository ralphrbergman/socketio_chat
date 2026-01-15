import { io } from "https://cdn.socket.io/4.8.1/socket.io.esm.min.js";

const JoinButton = document.getElementById('join-btn');
const Messages = document.getElementById('messages');
const MessageBox = document.getElementById('message');
const SendButton = document.getElementById('send-btn');
const UsernameLabel = document.getElementById('username-label');

const Socket = io({autoConnect: false});

JoinButton.addEventListener('click', function(ev) {
    const Username = UsernameLabel.value;

    Socket.on('connect', function() {
        Socket.emit('user_join', Username);
    });

    Socket.on('message_sent', function(finalMessage) {
        const MessageWrapper = document.createElement('li');
        MessageWrapper.textContent = finalMessage;

        Messages.appendChild(MessageWrapper);
    });

    Socket.connect();

    SendButton.addEventListener('click', function(ev) {
        const Content = MessageBox.value;

        Socket.emit('message', Username, Content);
        // Clear input box to ready up for next message.
        MessageBox.value = '';
    });
});
