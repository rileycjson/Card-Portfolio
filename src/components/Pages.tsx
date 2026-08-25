import type { ReactNode } from 'react';

import {
   BsFillSuitClubFill,
   BsFillSuitSpadeFill,
   BsFillSuitHeartFill,
   BsFillSuitDiamondFill,
} from 'react-icons/bs';

interface PageCardsProps {
   page: string;
   flipped: boolean[];
}

export type CardData = {
   type: 'title' | 'text';
   suit: ReactNode;
   content: ReactNode;
};

export default function pageCards({ page }: PageCardsProps): CardData[] {
   const pages: Record<string, CardData[]> = {
      'about me': [
         {
            type: 'title',
            suit: <BsFillSuitHeartFill className='h-full w-auto text-red' />,
            content: 'RILEY J',
         },
         { type: 'text', suit: <BsFillSuitHeartFill className='h-full w-auto text-red' />, content: <>React Node?</> },
         { type: 'text', suit: <BsFillSuitHeartFill className='h-full w-auto text-red' />, content: <></> },
         { type: 'text', suit: <BsFillSuitHeartFill className='h-full w-auto text-red' />, content: <></> },
      ],
      experience: [
         { type: 'title', suit: <BsFillSuitSpadeFill className='h-full w-auto text-black' />, content: 'EXPERIENCE' },
         { type: 'text', suit: <BsFillSuitSpadeFill className='h-full w-auto text-black' />, content: 'UTD STUDENT' },
         { type: 'text', suit: <BsFillSuitSpadeFill className='h-full w-auto text-black' />, content: 'PEER TUTOR' },
         { type: 'text', suit: <BsFillSuitSpadeFill className='h-full w-auto text-black' />, content: 'BADGERBOTS' },
      ],
      projects: [
         { type: 'title', suit: <BsFillSuitDiamondFill className='h-full w-auto text-red' />, content: 'PROJECTS' },
         { type: 'text', suit: <BsFillSuitDiamondFill className='h-full w-auto text-red' />, content: 'Projects 1' },
         { type: 'text', suit: <BsFillSuitDiamondFill className='h-full w-auto text-red' />, content: 'Projects 2' },
         { type: 'text', suit: <BsFillSuitDiamondFill className='h-full w-auto text-red' />, content: 'Projects 3' },
      ],
      'fun facts': [
         { type: 'title', suit: <BsFillSuitClubFill className='h-full w-auto text-black' />, content: 'FUN FACTS' },
         { type: 'text', suit: <BsFillSuitClubFill className='h-full w-auto text-black' />, content: 'Fun Fact 1' },
         { type: 'text', suit: <BsFillSuitClubFill className='h-full w-auto text-black' />, content: 'Fun Fact 2' },
         { type: 'text', suit: <BsFillSuitClubFill className='h-full w-auto text-black' />, content: 'Fun Fact 3' },
      ],
   };

   return pages[page] ?? [];
}