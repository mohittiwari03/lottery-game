import { useEffect, useState } from "react";
import Ticket from "./components/Ticket";
import Lottery from "./components/Lottery";
import ChooseTickes from "./components/ChooseTickes";

function App() {

    const [Ticket, setTicket] = useState()

    const [selected, setSelected] = useState(false)

  function handleSelect(number) {
    setTicket(number);
    setSelected(true);
  }



  return (

    <>
    <h1 className="text-6xl font-bold tracking-wider my-6">Lottery Game</h1>
    {
      
        !selected && (<div className="flex gap-2 justify-center mt-5">
        <ChooseTickes 
        n={3}
        onClick={() => setTicket(3)}
        handleSelect={handleSelect} />
        <ChooseTickes 
        n={5} 
        onClick={() => setTicket(5)}
        handleSelect={handleSelect} />
      </div>
    )}
    
    {selected && <Lottery n={Ticket} winningSum={10 || 20 || 30 || 40 || 50 } />}
    </>
  );
}

export default App;
