import useEmblaCarousel from "embla-carousel-react";
import { type EmblaOptionsType } from "embla-carousel";

import Card from "./Card";
import Content from "./Content";

interface BoardProps {
  page: string;
  faceUp: boolean[];
}
export default function Board({ page, faceUp }: BoardProps) {
  const options: EmblaOptionsType = {
    active: true,
    breakpoints: {
      "(min-width: 1300px)": { active: false },
    },
  };
  const [emblaRef, emblaApi] = useEmblaCarousel(options);

  emblaApi?.scrollTo(0);

  return (
    <div className="min-w-[360px] w-screen max-w-fit" ref={emblaRef}>
      <div className="flex touch-pan-y">
        <div className="pr-2.5 display-none" />
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="p-2.5">
            <Card
              className="w-[300px] h-[420px]"
              onClick={() => emblaApi?.scrollTo(i)}
              faceUp={faceUp[i]}
            >
              {Content(page).length > i ? Content(page)[i] : null}
            </Card>
          </div>
        ))}
        <div className="pl-2.5 display-none" />
      </div>
    </div>
  );
}
