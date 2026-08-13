const projectName: string = "recafacil-api";
const capacity: number = 200;
const isActive: boolean = true;

interface booking {
    id: string;
    resourceid: string;
    startat: Date;
    endat: Date;
    status: "PENDING" | "CONFIRMED" | "CANCELLED";
}

const booking: booking = {
    id: "abc123",
    resourceid: "room001",
    startat: new Date(),
    endat: new Date(),
    status: "PENDING",
};

console.log(projectName);
console.log(capacity);
console.log(isActive);
console.log(booking);