const socketMain = (io, pid) => {
  io.on("connection", (socket) => {
    console.log("someone connected");
  });
};

module.exports = socketMain;
