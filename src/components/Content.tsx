import type { IconType } from "react-icons";
import {
  BsFillSuitClubFill,
  BsFillSuitSpadeFill,
  BsFillSuitHeartFill,
  BsFillSuitDiamondFill,
} from "react-icons/bs";

function title(title: string, suit: IconType, color: string) {
  const Suit = suit;
  return (
    <div className="w-full h-full flex items-center justify-between cursor-default">
      <h1 className="h-full text-vertical text-black font-bold font-courier text-[2.5rem]">
        {title}
      </h1>
      <Suit className={"h-25 w-25 " + color} />
      <h1 className="h-full rotate-180 text-vertical text-black font-bold font-courier text-[2.5rem]">
        {title}
      </h1>
    </div>
  );
}

function text(suit: IconType, color: string, children: React.ReactNode) {
  const Suit = suit;
  return (
    <div className="w-full h-full flex flex-col gap-1">
      <Suit className={"w-10 h-10 pt-1 mr-auto " + color} />
      <p className="mx-2 text-black font-inter first-letter:float-left first-letter:mr-1 first-letter:font-bold first-letter:font-courier first-letter:text-[2.5rem] first-letter:leading-none">
        {children}
      </p>
      <Suit
        className={"rotate-180 w-10 h-10 pt-1 mt-auto ml-auto " + color}
      />
    </div>
  );
}

export default function Content(page: string): React.ReactNode[] {
  const content: Record<string, React.ReactNode[]> = {
    "ABOUT ME": [
      title("ABOUT ME", BsFillSuitClubFill, "text-black"),
      text(
        BsFillSuitClubFill,
        "text-black",
        <>
          Ahoy there!
        </>,
      )
    ],
    EXPERIENCE: [
      title("EXPERIENCE", BsFillSuitDiamondFill, "text-red"),
      text(BsFillSuitDiamondFill, "text-red", <>Card 1</>),
      text(BsFillSuitDiamondFill, "text-red", <>Card 2</>),
    ],
    PROJECTS: [
      title("PROJECTS", BsFillSuitSpadeFill, "text-black"),
      text(BsFillSuitSpadeFill, "text-black", <>Card 1</>),
    ],
    INTERESTS: [
      title("INTERESTS", BsFillSuitHeartFill, "text-red"),
      text(BsFillSuitHeartFill, "text-red", <>Card 1</>),
      text(BsFillSuitHeartFill, "text-red", <>Card 2</>),
      text(BsFillSuitHeartFill, "text-red", <>Card 3</>),
    ],
  };

  return content[page] ?? [];
}
