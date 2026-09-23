import { useState, useEffect } from "react";

import Card from "./Card";
import {
  BsFillSuitClubFill,
  BsFillSuitSpadeFill,
  BsFillSuitHeartFill,
  BsFillSuitDiamondFill,
} from "react-icons/bs";

interface HandProps {
  activePage: string;
  onClick: (item: string) => void;
}

export default function Hand({ activePage, onClick }: HandProps) {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const menuCards = [
    {
      page: "ABOUT ME",
      rotate: "-rotate-15",
      suit: BsFillSuitClubFill,
      color: "text-black",
    },
    {
      page: "EXPERIENCE",
      rotate: "-rotate-5",
      suit: BsFillSuitDiamondFill,
      color: "text-red",
    },
    {
      page: "PROJECTS",
      rotate: "rotate-5",
      suit: BsFillSuitSpadeFill,
      color: "text-black",
    },
    {
      page: "INTERESTS",
      rotate: "rotate-15",
      suit: BsFillSuitHeartFill,
      color: "text-red",
    },
  ];

  return (
    <div className="h-[200px] flex flex-row relative justify-center">
      {menuCards.map((hand, index) => (
        <div
          key={index}
          className={"absolute " + hand.rotate}
          style={{
            transformOrigin: `50% ${windowWidth < 800 ? windowWidth : 800}px`,
          }}
        >
          <Card
            className={
              "w-[150px] h-[210px] md:w-[200px] md:h-[280px] cursor-pointer" +
              (activePage === hand.page
                ? " -translate-y-3"
                : " hover:-translate-y-3")
            }
            onClick={() => onClick(hand.page)}
          >
            <div className="relative w-full h-full flex">
              <a className="absolute text-vertical text-black font-bold font-courier text-2xl">
                {hand.page}
              </a>
              <hand.suit
                className={
                  "m-auto w-15 h-15 md:w-20 md:h-20" +
                  (hand.color ? ` ${hand.color}` : "")
                }
              />
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
}
