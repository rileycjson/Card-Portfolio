interface CardProps {
    flipped?: boolean;
}

function Card({ flipped }: CardProps) {
    return (
        <div className='w-[300px] h-[420px] perspective-[1500px]'>
            <div
                className={
                    'relative w-full h-full rounded-xl transition-all duration-1000 transform-3d' +
                    (flipped ? '' : ' -rotate-y-180')
                }
            >
                <div className='absolute w-full h-full rounded-xl backface-hidden bg-white border-4 border-off-white p-3 flex flex-col gap-2'>
                    Front
                </div>
                <div>

                </div>
                <div className='absolute rotate-y-180 w-full h-full rounded-xl backface-hidden bg-white border-4 border-off-white'>
                        <div className='w-full h-full rounded-2xl bg-red border-12 border-white'></div>
                </div>
            </div>
        </div>
    );
}
export default Card;
