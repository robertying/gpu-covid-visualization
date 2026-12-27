import { useEffect, useState } from "react";

const useWidth = (element: HTMLElement | null) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!element) {
      return;
    }

    const resizeObserver = new ResizeObserver(() => {
      // Chrome leaves an input's padding out of its clientWidth.
      setWidth(element.offsetWidth);
    });

    resizeObserver.observe(element);

    return () => {
      resizeObserver.unobserve(element);
    };
  }, [element]);

  return width;
};

export default useWidth;
