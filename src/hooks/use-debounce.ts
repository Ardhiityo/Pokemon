import { useRef } from "react";

export default function useDebounce() {
    const timeoutId = useRef(0);

    const debounce = (callback: () => void, delay: number) => {
        if (timeoutId.current) clearTimeout(timeoutId.current);
        timeoutId.current = setTimeout(() => callback(), delay)
    }

    return debounce;
}