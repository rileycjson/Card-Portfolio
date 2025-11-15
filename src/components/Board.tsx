import useEmblaCarousel from 'embla-carousel-react';
import { type EmblaOptionsType } from 'embla-carousel'

import Card from './Card';

interface BoardProps {
    flipped: boolean[];
}

function Board({flipped}: BoardProps) {
    const options: EmblaOptionsType = {
        active: true,
        breakpoints: {
            '(min-width: 130s0px)': { active: false },
        },
    };
    const [emblaRef] = useEmblaCarousel(options);

    return (
        <div
            className='min-w-[360px] w-screen max-w-fit py-6 overflow-hidden'
            ref={emblaRef}
        >
            <div className='flex touch-pan-y'>
                <div className='pr-[10px] display-none' />
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className='p-[10px]'>
                        <Card flipped={Boolean(flipped[i])} />
                    </div>
                ))}
                <div className='pl-[10px] display-none' />
            </div>
        </div>
    );
}

export default Board;