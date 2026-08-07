const { Server } = require("socket.io");
const db = require("./config/db");

let io;
let waitingQueue = []; 
const activeRooms = new Map(); // roomId -> { users: [userIds], problemId, startTime }

// A helper to grab a random medium/easy problem for a battle
async function getRandomProblem() {
    try {
        const result = await db.query("SELECT id FROM problems ORDER BY RANDOM() LIMIT 1");
        return result.rows[0]?.id || 1;
    } catch (e) {
        console.error("Failed to get random problem:", e);
        return 1;
    }
}

function initializeSockets(server) {
    const allowedOrigins = process.env.FRONTEND_URLS
        ? process.env.FRONTEND_URLS.split(',').map(u => u.trim())
        : ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'];

    io = new Server(server, {
        cors: {
            origin: allowedOrigins,
            credentials: true
        }
    });

    io.on("connection", (socket) => {
        console.log(`Socket connected: ${socket.id}`);

        socket.on("join_queue", async (userData) => {
            // Check if already in queue
            if (waitingQueue.find(p => p.socket.id === socket.id)) return;
            
            const player = { socket, user: userData || { name: 'Anonymous', rating: 1200 } };
            waitingQueue.push(player);
            
            console.log(`User ${player.user.name} joined queue. Queue length: ${waitingQueue.length}`);

            // If we have 2 players, start a match instantly!
            if (waitingQueue.length >= 2) {
                const player1 = waitingQueue.shift();
                const player2 = waitingQueue.shift();
                
                const roomId = `room_${Date.now()}_${Math.floor(Math.random()*1000)}`;
                const problemId = await getRandomProblem();

                activeRooms.set(roomId, {
                    users: [player1.socket.id, player2.socket.id],
                    problemId,
                    startTime: Date.now()
                });

                // Join both sockets to the room
                player1.socket.join(roomId);
                player2.socket.join(roomId);

                // Let both players know the match started
                // Give them the opponent's data so they can display the rival
                io.to(player1.socket.id).emit("match_found", {
                    roomId,
                    problemId,
                    opponent: player2.user
                });

                io.to(player2.socket.id).emit("match_found", {
                    roomId,
                    problemId,
                    opponent: player1.user
                });
                
                console.log(`Match started in ${roomId} on problem ${problemId}`);
            }
        });

        // ── Progress Sync: Live test cases 
        socket.on("sync_progress", ({ roomId, passedCount, totalCount }) => {
            // Broadcast strictly to others in the room
            socket.to(roomId).emit("opponent_progress", { passedCount, totalCount });
        });

        // ── Match Over: Someone passed all test cases
        socket.on("match_victory", ({ roomId }) => {
            socket.to(roomId).emit("match_over", { winnerSocketId: socket.id, message: "Opponent finished first!" });
            socket.emit("match_over", { winnerSocketId: socket.id, message: "You won!" });
            // Cleanup the room
            activeRooms.delete(roomId);
            io.socketsLeave(roomId); // force drop out of room
        });

        socket.on("forfeit_match", ({ roomId }) => {
            socket.to(roomId).emit("match_over", { winnerSocketId: "forfeit", message: "Opponent fled the battle! You win by default." });
            activeRooms.delete(roomId);
            io.socketsLeave(roomId);
        });

        socket.on("leave_queue", () => {
            waitingQueue = waitingQueue.filter(p => p.socket.id !== socket.id);
        });

        socket.on("disconnect", () => {
            // remove from queue if they drop
            waitingQueue = waitingQueue.filter(p => p.socket.id !== socket.id);
            // If they were in an active room, notify the other person they forfeit!
            activeRooms.forEach((data, roomId) => {
                if (data.users.includes(socket.id)) {
                    socket.to(roomId).emit("match_over", { message: "Opponent disconnected. You win by forfeit!" });
                    activeRooms.delete(roomId);
                }
            });
            console.log(`Socket disconnected: ${socket.id}`);
        });
    });
}

function getIo() {
    return io;
}

module.exports = { initializeSockets, getIo };
