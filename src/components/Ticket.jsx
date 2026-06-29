import React from "react";
import TicketNum from "./TicketNum";

function Ticket({ ticket }) {
  return (
    <div className=" font-semibold text-6xl border-2 rounded-lg border-pink-300 p-4 px-16">
      {ticket.map((num, idx) => (
        <TicketNum num={num} key={idx} />
      ))}
    </div>
  );
}

export default Ticket;
