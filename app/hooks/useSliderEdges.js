import { useEffect, useState } from "react";

export default function useSliderEdges(ref, itemsLength) {
  const [canLeft, setCanLeft] = useState(false);

  const [canRight, setCanRight] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) return undefined;

    function update() {
      setCanLeft(node.scrollLeft > 4);

      setCanRight(node.scrollLeft + node.clientWidth < node.scrollWidth - 4);
    }

    update();

    node.addEventListener("scroll", update, {
      passive: true,
    });

    window.addEventListener("resize", update);

    return () => {
      node.removeEventListener("scroll", update);

      window.removeEventListener("resize", update);
    };
  }, [ref, itemsLength]);

  return {
    canLeft,
    canRight,
  };
}
