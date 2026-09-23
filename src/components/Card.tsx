interface CardProps {
  faceUp?: boolean;
  onClick: () => void;
  children?: React.ReactNode;
  className?: string;
}
export default function Card({
  faceUp = true,
  onClick,
  children,
  className,
}: CardProps) {
  return (
    <div
      className={
        "relative transform-3d transition-all duration-600" +
        (className ? " " + className : "") +
        (faceUp ? "" : " rotate-y-180")
      }
      onClick={onClick}
    >
      <div className="absolute backface-hidden w-full h-full px-3 py-2 bg-white border-3 border-off-white rounded-xl">
        {children}
      </div>
      <div className="absolute rotate-y-180 backface-hidden w-full h-full p-3 bg-white border-3 border-off-white rounded-xl">
        <div className="w-full h-full bg-red rounded-md"></div>
      </div>
    </div>
  );
}
