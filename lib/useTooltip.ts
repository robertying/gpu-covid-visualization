import {
  autoPlacement,
  autoUpdate,
  limitShift,
  offset,
  shift,
  useFloating,
  type ReferenceType,
} from "@floating-ui/react-dom";

/**
 * Places a tooltip `distance` pixels from its anchor, on the side with the most space, and keeps it
 * there while the page scrolls, resizes, or changes layout.
 */
const useTooltip = (anchor: ReferenceType | null, distance: number) => {
  const { refs, floatingStyles } = useFloating({
    elements: { reference: anchor },
    middleware: [offset(distance), autoPlacement(), shift({ limiter: limitShift() })],
    whileElementsMounted: autoUpdate,
  });

  return {
    setTooltipElement: refs.setFloating,
    // The tooltip can overlap its anchor, and would end the hover if it took the pointer.
    tooltipStyles: { ...floatingStyles, pointerEvents: "none" } as const,
  };
};

export default useTooltip;
