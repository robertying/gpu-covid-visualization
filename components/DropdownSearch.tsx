import { useMemo, useState } from "react";
import { autoUpdate, flip, limitShift, offset, shift, useFloating } from "@floating-ui/react-dom";
import Fuse from "fuse.js";
import useWidth from "lib/useWidth";

export interface DropdownSearchProps {
  data: string[];
  placeholder?: string;
  onAdd?: (gpu: string) => void;
}

const DropdownSearch: React.FC<DropdownSearchProps> = ({ data, placeholder, onAdd }) => {
  const [inputElement, setInputElement] = useState<HTMLInputElement | null>(null);

  const width = useWidth(inputElement);

  const { refs, floatingStyles } = useFloating({
    placement: "bottom-start",
    elements: { reference: inputElement },
    middleware: [offset(4), flip(), shift({ limiter: limitShift() })],
    whileElementsMounted: autoUpdate,
  });

  const [searchQuery, setSearchQuery] = useState<string>("");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const searchResults = useMemo(() => {
    const fuse = new Fuse(data);
    const results = fuse.search(searchQuery, { limit: 5 });
    return results.map((result) => result.item);
  }, [data, searchQuery]);

  return (
    <div className="relative flex items-center">
      <input
        ref={setInputElement}
        className="bg-gray-100 hover:bg-gray-300 dark:bg-gray-800 dark:hover:bg-gray-600 font-semibold text-sm py-1 px-2 rounded-sm w-full"
        type="text"
        placeholder={placeholder}
        value={searchQuery}
        onChange={handleSearch}
      />
      {searchQuery && (
        <button
          type="button"
          aria-label="Clear search"
          className="hover:bg-gray-300 active:bg-opacity-60 dark:hover:bg-gray-600 dark:active:bg-opacity-60 rounded-full w-4 h-4 absolute right-2 inset-y-0 my-auto"
          onClick={() => setSearchQuery("")}
        >
          <svg
            width="100%"
            height="100%"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      )}
      <div ref={refs.setFloating} style={{ ...floatingStyles, zIndex: 50 }}>
        <div
          className={
            "bg-white dark:bg-black shadow-lg dark:shadow-none dark:border-gray-600 dark:border rounded-sm text-sm " +
            (searchQuery ? "" : "invisible")
          }
          style={{ width }}
        >
          {!searchQuery ? null : searchResults.length > 0 ? (
            searchResults.map((result) => (
              <button
                key={result}
                className="py-1 px-2 hover:bg-gray-200 active:bg-opacity-60 dark:hover:bg-gray-700 dark:active:bg-opacity-60 w-full text-left first-of-type:rounded-t last-of-type:rounded-b"
                onClick={() => {
                  onAdd?.(result);
                  setSearchQuery("");
                }}
              >
                {result}
              </button>
            ))
          ) : (
            <div className="py-1 px-2">No results found</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DropdownSearch;
