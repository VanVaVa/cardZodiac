import { useMemo, useRef } from "react";
import { useMousePosition } from "../../shared/hooks/useMousePosition";
import styles from "./card.module.scss";

const Card = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { x, y } = useMousePosition();

  const transform = useMemo(() => {
    if (!cardRef.current) return {};

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const rotateY = (x - centerX) / 30;
    const rotateX = (y - centerY) / 15;

    return {
      transform: `rotate3d(5, 10, 0, ${rotateY}deg) rotate3d(10, 0, 1, ${rotateX}deg)`,
      backgroundPosition: `${x - centerX - 245}px ${y - centerY - 260}px`,
    };
  }, [x, y]);

  return <div ref={cardRef} className={styles.wrapper} style={transform} />;
};

export default Card;
