interface Booking {
  id: string;
  resourceId: string;
  startAt: Date;
  endAt: Date;
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
}

const booking: Booking = {
  id: "abc123",
  resourceId: "room001",
  startAt: new Date(),
  endAt: new Date(),
  status: "PENDING"
};

console.log(booking);