import { useEffect, useRef } from "react";

export const Cursor = () => {
    const cursorRef = useRef(null);
    const cursorOutlineRef = useRef(null);

    useEffect(() => {
        const mouseMove = (e) => {
            const { clientX, clientY } = e;

            // Main dot
            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
            }

            // Outer ring with slight delay/smoothness via transition in CSS or requestAnimationFrame
            // For simplicity/performance in React, we'll let CSS transitions handle the lag effect
            if (cursorOutlineRef.current) {
                // animate works better for lag if we use JS, but let's try direct update first
                // Adding a slight delay via code would require a loop.
                // Let's stick to CSS transition for the outline for the "lag" feel.
                cursorOutlineRef.current.animate({
                    left: `${clientX}px`,
                    top: `${clientY}px`
                }, { duration: 500, fill: "forwards" });
            }
        };

        window.addEventListener("mousemove", mouseMove);
        return () => window.removeEventListener("mousemove", mouseMove);
    }, []);

    return (
        <>
            <div className="cursor-dot" ref={cursorRef} />
            <div className="cursor-ring" ref={cursorOutlineRef} />
        </>
    );
};
