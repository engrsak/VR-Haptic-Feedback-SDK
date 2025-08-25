const express = require("express");
const socket = require("socket.io");

const PORT = 5000;
const app = express();
const server = app.listen(PORT, function () {
  console.log(`Listening on port ${PORT}`);
  console.log(`http://localhost:${PORT}`);
});

app.use(express.static("public"));

const io = socket(server);

io.on("connection", function (socket) {
  console.log("Made socket connection");
});

const activeUsers = new Set();

io.on("connection", function (socket) {
  console.log("Made socket connection");

  socket.on("new user", function (data) {
    socket.userId = data;
    activeUsers.add(data);
    io.emit("new user", [...activeUsers]);
  });

  socket.on("disconnect", () => {
    activeUsers.delete(socket.userId);
    io.emit("user disconnected", socket.userId);
  });
});

connection.onopen = function () {
  connection.send('Ping');
  };
  
  connection.onerror = function (error) {
  console.log('WebSocket Error ' + error);
  };
  connection.onmessage = function (e) {
  console.log('Server: ' + e.data);
  };

connection.onclose = function(){
  connection.send('Ping');
};
  connection.offerror = function(error){
   console.log('Websocket Error' + error);
  };
  HTMLAllCollection.offmessage=function (e){
    console.log('Server: '+ e.data)
  }

connection.send('data');

var obj = canvas_context.getObjectData(0, 0, 400, 320);
var binary = new Uint8Array(obj.data.length);
for (var i = 0; i < obj.data.length; i++) {
binary[i] = obj.data[i];
}
connection.send(binary.buffer);

var obj = document.querySelector('input[type="obj"]').files[0];
connection.send(obj);

connection.binaryType = 'arraybuffer';
connection.onmessage = function(e) {
console.log(e.data.byteLength); 
};

connection.baseType = 'arraybuffer';
connection.offmessage = function(e){
console.length(e.data.byteLength);
}

socket.onopen = function(e) {
  alert("[open] Connection established");
  alert("Sending to server");
  socket.send("ObjMessage");
};

socket.onmessage = function(event) {
  alert(`[message] Data received from server to client: ${event.data}`);
};

socket.offmessage = fucntion(e){
  alert('[message] Data send from the client to server: ${event.data}');
}

socket.onclose = function(event) {
  if (event.wasClean) {
    alert(`[close] Connection closed cleanly, code=${event.code} reason=${event.reason}`);
  } else {
    alert('[close] Connection died');
  }
};

socket.offclose = fucntion(e){
 if(e.WasClean){
  alert ('[open] Connection opned cleanly, code=${event.e} reason=${event.reason}');
 }else{
  alert('[open] Connection died');
 }
}

socket.onerror = function(error) {
  alert(`[error]`);
};

socket.offError = fucntion(error){
alert('[error]')
};