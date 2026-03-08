const express = require("express");
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Seats array (10 seats)
const seats = Array.from({ length: 10 }, (_, i) => ({
  seatNumber: i + 1,
  booked: false
}));

// Temporary locks to simulate concurrency
const seatLocks = {};

// Route to view seats
app.get("/seats", (req, res) => {
  res.json(seats);
});

// Route to book a seat
app.post("/book", (req, res) => {
  const { seatNumber } = req.body;
  if (!seatNumber || seatNumber < 1 || seatNumber > seats.length) {
    return res.status(400).send("Invalid seat number!");
  }

  // Simulate lock
  if (seatLocks[seatNumber]) {
    return res.status(409).send("Seat is currently locked! Try again.");
  }

  seatLocks[seatNumber] = true; // lock seat

  const seat = seats.find((s) => s.seatNumber === seatNumber);
  if (seat.booked) {
    seatLocks[seatNumber] = false; // release lock
    return res.status(400).send("Seat already booked!");
  }

  seat.booked = true;

  // Release lock after 1 second (simulate concurrency)
  setTimeout(() => {
    seatLocks[seatNumber] = false;
  }, 1000);

  res.send(`Seat ${seatNumber} booked successfully!`);
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));