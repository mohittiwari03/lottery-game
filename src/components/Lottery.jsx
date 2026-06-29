import React, { useState } from "react";
import { genTicket, sum } from "../functions/helper";
import Ticket from "./Ticket";

function Lottery({ n, winningSum}) {
  const [ticket, setTicket] = useState(genTicket(n));

  const [selected, setSelected] = useState(false)

  let isWinning = sum(ticket) === winningSum;

  const buyTicket = () => {
    setTicket(genTicket(n));
    setSelected(true)
  };

  return (
    <div className="flex flex-col justify-center items-center gap-4">
      { !selected &&
      (<button 
      className="border rounded-lg border-pink-300 active:scale-95 text-white bg-black  m-4 py-1 px-4 "
      onClick={buyTicket}
      >
        Buy Ticket
      </button>)
      }
      {
        selected &&
      (<>
      <Ticket ticket={ticket} /><h3 className="text-2xl mt-4">
          {isWinning && "Congratulations, you won!"}
          {!isWinning && "Better Luck next time!"}
        </h3></>)}
    </div>
  );
}

export default Lottery;
