import { useState, useEffect } from 'react';

import useEmblaCarousel from 'embla-carousel-react';
import { type EmblaOptionsType } from 'embla-carousel';

import {
   BsFillSuitClubFill,
   BsFillSuitSpadeFill,
   BsFillSuitHeartFill,
   BsFillSuitDiamondFill,
} from 'react-icons/bs';

import { BigHand, SmallHand } from './components/Hands';

import { TitleCard, TextCard } from './components/Cards';
import pageCards, { type CardData } from './components/Pages';

function App() {
   const options: EmblaOptionsType = {
      active: true,
      breakpoints: {
         '(min-width: 1300px)': { active: false },
      },
   };
   const [emblaRef, emblaApi] = useEmblaCarousel(options);

   const [handOpen, setHandOpen] = useState<boolean>(false);
   const [currentPage, setCurrentPage] = useState<string>('about me');
   const [displayPage, setDisplayPage] = useState<string>('about me');

   // States for animating cards
   const [flipped, setFlipped] = useState<boolean[]>(Array(4).fill(true));
   const [isAnimating, setIsAnimating] = useState(false);

   const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

   const flipCards = async (
      cardCount: number,
      direction: 'forward' | 'backward',
      faceUp: boolean,
   ) => {
      setIsAnimating(true);
      for (let i = 0; i < cardCount; i++) {
         const index = direction === 'forward' ? i : cardCount - 1 - i;
         setFlipped((prev) => {
            const next = [...prev];
            next[index] = faceUp;
            return next;
         });
         await sleep(200);
      }
      await sleep(400);
      setIsAnimating(false);
   };

   const changePage = async (page: string, cardCount: number) => {
      if (isAnimating) return;
      setCurrentPage(page);
      setHandOpen(false);
      emblaApi?.scrollTo(0);
      await flipCards(flipped.filter(item => !item).length, 'backward', true);
      setDisplayPage(page);
      await sleep(400);
      await flipCards(cardCount, 'forward', false);
   };

   useEffect(() => {
      flipCards(3, 'forward', false);
   }, []);

   return ( 
      <div className='w-screen h-screen bg-table flex flex-col items-center justify-between overflow-clip'>
         <div className='h-[50px]' />
         <div
            className='min-w-[360px] w-screen max-w-fit py-6 overflow-hidden'
            ref={emblaRef}
         >
            <div className='flex touch-pan-y'>
               <div className='pr-[10px] display-none' />
               {pageCards({ page: displayPage, flipped }).map((data: CardData, index) => (
                  <div key={index} className='p-[10px]'>
                     {index === 0 ? (
                        <TitleCard flipped={flipped[index]} suit={data.suit}>
                           {data.content}
                        </TitleCard>
                     ) : (
                        <TextCard flipped={flipped[index]} suit={data.suit}>
                           {data.content}
                        </TextCard>
                     )}
                  </div>
               ))}
               <div className='pl-[10px] display-none' />
            </div>
         </div>
         <div className='hidden md:block'>
            <BigHand currentPage={currentPage} changePage={changePage} />
         </div>
         <div className='md:hidden'>
            <SmallHand
               currentPage={currentPage}
               changePage={changePage}
               handOpen={handOpen}
               setHandOpen={setHandOpen}
            />
         </div>
      </div>
   );
}

export default App;