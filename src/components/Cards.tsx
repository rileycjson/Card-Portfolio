
interface CardFrontProps {
   children?: React.ReactNode;
}
function CardFront({ children }: CardFrontProps) {
   return (
      <div className='w-full h-full px-3 py-2 bg-white border-3 border-off-white rounded-xl'>
         {children}
      </div>
   );
}
function CardBack() {
   return (
      <div className='w-full h-full p-3 bg-white border-3 border-off-white rounded-xl'>
         <div className='w-full h-full bg-red rounded-md'></div>
      </div>
   );
}

interface ButtonCardProps {
   title: string;
   active: boolean;
   moveActive: boolean;
   action: Function;
}
function ButtonCard({ title, active, moveActive, action }: ButtonCardProps) {
   return (
      <div
         className={
            'w-[250px] h-[350px] cursor-pointer transition-all' +
            (active && moveActive
               ? ' -translate-y-4 hover:-translate-y-6'
               : ' hover:-translate-y-2')
         }
         onClick={() => action()}
      >
         <CardFront>
            <a
               className={
                  'select-none text-3xl font-bold font-courier' +
                  (active ? ' text-red' : ' text-black')
               }
            >
               {title}
            </a>
         </CardFront>
      </div>
   );
}

interface ContentCardProps {
   flipped?: boolean;
   children?: React.ReactNode;
}
function ContentCard({ flipped, children }: ContentCardProps) {
   return (
      <div
         className={
            'relative w-[300px] h-[420px] transform-3d transition-all duration-1000' +
            (flipped ? ' -rotate-y-180' : '')
         }
      >
         <div className={'absolute backface-hidden w-full h-full'}>
            <CardFront>{children}</CardFront>
         </div>
         <div className='absolute rotate-y-180 backface-hidden w-full h-full'>
            <CardBack />
         </div>
      </div>
   );
}

interface TitleCardProps {
   flipped?: boolean;
   suit?: React.ReactNode;
   children?: React.ReactNode;
}
function TitleCard({ flipped, suit, children }: TitleCardProps) {
   return (
      <ContentCard flipped={flipped}>
         <div className='w-full h-full flex items-center justify-between'>
            <h1 className='h-full text-vertical text-black font-bold font-courier text-[2.6rem]'>
               {children}
            </h1>
            <div className='h-30 w-30'>
               {suit}
            </div>

            <h1 className='h-full rotate-180 text-vertical text-black font-bold font-courier text-[2.6rem]'>
               {children}
            </h1>
         </div>
      </ContentCard>
   );
}

interface TextCardProps {
   flipped?: boolean;
   suit?: React.ReactNode;
   children?: React.ReactNode;
}
function TextCard({ flipped, suit, children }: TextCardProps) {
   return (
      <ContentCard flipped={flipped}>
         <div className='w-full h-full'>
            <div className='h-1/12 w-full pt-1'>
               {suit}
            </div>
            <p className='h-10/12 w-full font-medium text-black font-inter overflow-hidden'>
               {children}
            </p>
            <div className='h-1/12 w-full pt-1 rotate-180'>
               {suit}
            </div>
         </div>
      </ContentCard>
   );
}

export { ButtonCard, ContentCard, TitleCard, TextCard };