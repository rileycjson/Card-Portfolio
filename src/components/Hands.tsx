import { ButtonCard } from './Cards';

interface BigHandsProps {
   currentPage: string;
   changePage: Function;
}
function BigHand({ currentPage, changePage }: BigHandsProps) {
   return (
      <div className='md:flex h-[100px] w-screen p-5 relative justify-center'>
         <div className='absolute origin-[50%_2000px] -rotate-8'>
            <ButtonCard
               title='ABOUT ME'
               active={currentPage === 'about me'}
               moveActive={true}
               action={() => changePage('about me', 2)}
            />
         </div>
         <div className='absolute origin-[50%_2000px] -rotate-3'>
            <ButtonCard
               title='EXPERIENCE'
               active={currentPage === 'experience'}
               moveActive={true}
               action={() => changePage('experience', 3)}
            />
         </div>
         <div className='absolute origin-[50%_2000px] rotate-3'>
            <ButtonCard
               title='PROJECTS'
               active={currentPage === 'projects'}
               moveActive={true}
               action={() => changePage('projects', 3)}
            />
         </div>
         <div className='absolute origin-[50%_2000px] rotate-8'>
            <ButtonCard
               title='FUN FACTS'
               active={currentPage === 'fun facts'}
               moveActive={true}
               action={() => changePage('fun facts', 4)}
            />
         </div>
      </div>
   );
}

interface SmallHandsProps {
   currentPage: string;
   changePage: Function;
   handOpen: boolean;
   setHandOpen: Function;
}
function SmallHand({ currentPage, changePage, handOpen, setHandOpen }: SmallHandsProps) {
   return (
      <div
            className={
               'h-[100px] w-screen p-5 relative flex justify-center transition-all duration-1000 ' +
               (handOpen ? ' -translate-y-48' : 'translate-y-8')
            }
         >
            <div className='absolute'>
               <ButtonCard
                  title={handOpen ? 'CLOSE HAND' : 'OPEN HAND'}
                  active={false}
                  moveActive={false}
                  action={() => setHandOpen(!handOpen)}
               />
            </div>
            <div className='absolute translate-y-14 scale-101'>
               <ButtonCard
                  title='ABOUT ME'
                  active={currentPage === 'about me'}
                  moveActive={false}
                  action={() => changePage('about me')}
               />
            </div>
            <div className='absolute translate-y-28 scale-102'>
               <ButtonCard
                  title='EXPERIENCE'
                  active={currentPage === 'experience'}
                  moveActive={false}
                  action={() => changePage('experience')}
               />
            </div>
            <div className='absolute translate-y-42  scale-103'>
               <ButtonCard
                  title='PROJECTS'
                  active={currentPage === 'projects'}
                  moveActive={false}
                  action={() => changePage('projects')}
               />
            </div>
            <div className='absolute translate-y-56  scale-104'>
               <ButtonCard
                  title='FUN FACTS'
                  active={currentPage === 'fun facts'}
                  moveActive={false}
                  action={() => changePage('fun facts')}
               />
            </div>
         </div>
   );
}

export { BigHand, SmallHand };