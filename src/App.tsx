import { useState, useEffect } from "react";

import Hand from "./components/Hand";
import Board from "./components/Board"
import Content from "./components/Content"

function App() {
  const [queuedPage, setQueuedPage] = useState<string>("");
  const [page, setPage] = useState<string>("");

  const [animating, setAnimating] = useState<boolean>(false);
  const [faceUp, flipUp] = useState<boolean[]>(Array(4).fill(false));

  const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

  const flipCards = async (count: number, faceUp: boolean) => {
    for(let i = 0; i < count; i++) {
      console.log("Flipping: " + i)
      flipUp((prev) => {
        const next = [...prev];
        next[i] = faceUp;
        return next;
      })
      await sleep(300);
    }
  }

  const changePage = async (newPage: string) => {
    if (animating) return;
    setQueuedPage(newPage);
    setAnimating(true);
    const oldCardCount = Content(page).length
    const newCardCount = Content(newPage).length
    await flipCards(oldCardCount, false);
    setPage(newPage);
    await flipCards(newCardCount, true);
    setAnimating(false);
  };

  useEffect(() => {
    changePage("ABOUT ME");
  }, []);

  return (
    <div className="w-screen h-screen bg-table flex flex-col items-center justify-between overflow-clip">
      <div/>
      <Board page={page} faceUp={faceUp} />

      <Hand activePage={queuedPage} onClick={changePage} />
    </div>
  );
}

export default App;
