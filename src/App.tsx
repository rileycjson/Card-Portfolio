import { useState, useEffect } from 'react';


import Card from './components/Card';
import Board from './components/Board';

function App() {
    const [flipped, setFlipped] = useState<boolean[]>(
        Array(5).fill(false)
    );
    const [isAnimating, setIsAnimating] = useState(false);


    const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));
    const delay = 150; // milliseconds between flips

    const flipCardsUp = async (cardCount: number) => {
        if (isAnimating) return;

        setIsAnimating(true);

        for (let i = 0; i < cardCount; i++) {
            await sleep(delay);
            setFlipped((prev) => {
                const next = [...prev];
                next[i] = true;
                return next;
            });
        }

        setIsAnimating(false);
    };

    // 600ms is a good buffer between flip down and flip up

    const flipCardsDown = async () => {
        if (isAnimating) return;
        setIsAnimating(true);

        let cardCount = flipped.filter(Boolean).length;

        for (let i = cardCount - 1; i >= 0; i--) {
            setFlipped((prev) => {
                const next = [...prev];
                next[i] = false;
                return next;
            });
            await sleep(delay);
        }

        setIsAnimating(false);
    };

    useEffect(() => {
        flipCardsUp(3);
    }, []);

    return (
        <div className='w-screen h-screen bg-green flex flex-col items-center justify-center gap-5'>
            <div>
                <Board flipped={flipped} />
            </div>

            <div className='flex gap-5'>
                <button onClick={() => flipCardsUp(1)}>Flip Up 1</button>
                <button onClick={() => flipCardsUp(3)}>Flip Up 3</button>
                <button onClick={() => flipCardsUp(5)}>Flip Up 5</button>
                <button onClick={() => flipCardsDown()}>Flip Down</button>
            </div>
        </div>
    );
}

export default App;
