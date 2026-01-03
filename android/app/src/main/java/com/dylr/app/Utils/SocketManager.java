package com.dylr.app.Utils;

import io.socket.client.Ack;
import io.socket.client.IO;
import io.socket.client.Socket;
import io.socket.emitter.Emitter;
import org.json.JSONObject;

import java.net.URISyntaxException;

public class SocketManager {
    private static SocketManager instance;
    private Socket socket;

    private SocketManager() {
        try {
            IO.Options options = new IO.Options();
            options.transports = new String[]{"websocket", "polling"};
            options.forceNew = true; // Force a new connection each time
            options.reconnection = true;
            options.reconnectionDelay = 3000;
            options.reconnectionDelayMax = 5000;
//            options.secure = true; // Ensure secure connection

            socket = IO.socket("https://telephonesocket.testenvapp.com/", options);
        } catch (URISyntaxException e) {
            e.printStackTrace();
        }
    }

    public static SocketManager getInstance() {
        if (instance == null) {
            instance = new SocketManager();
        }
        return instance;
    }

    public Socket getSocket() {
        return socket;
    }

    public void connect() {
        socket.connect();
    }

    public void disconnect() {
        socket.disconnect();
    }

    public void emit(String event, JSONObject data, Ack ack) {
        socket.emit(event, data, ack);
    }

    public void on(String event, Emitter.Listener listener) {
        socket.on(event, listener);
    }

    public boolean isConnected() {
        return socket.connected();
    }
}
