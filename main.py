from flask import Flask, render_template
from flask_socketio import SocketIO

def create_app() -> Flask:
    app = Flask(
        import_name = __name__
    )
    io = SocketIO(app)
    io.run(app)

    @app.get('/')
    def index_page():
        return render_template('index.html')

    @io.on('connect')
    def user_connect():
        print('New user connected')

    @io.on('user_join')
    def user_join(username: str):
        print(f'{username} joined the chat')

    @io.on('message')
    def on_message(username: str, content: str):
        content = content.strip()

        if len(content):
            message = f'{username}: {content}'

            io.emit('message_sent', message)
            print(message)

    return app
