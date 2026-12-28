// /* eslint-disable react-hooks/set-state-in-effect */
// "use client";

// import { useState, useEffect } from "react";
// import { useTheme } from "next-themes";
// import { Sun, Moon } from "lucide-react";

// export function ThemeToggle() {
//     const [mounted, setMounted] = useState(false);
//     const { theme, setTheme } = useTheme();

//     useEffect(() => {
//         setMounted(true);
//     }, []);

//     if (!mounted) {
//         return <div className="p-2 w-10 h-10" />;
//     }

//     return (
//         <button
//             onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
//             className="p-2 rounded-xl bg-secondary hover:bg-secondary/80 transition-all duration-300 border border-white/10 dark:border-white/10"
//             aria-label="Toggle theme"
//         >
//             {theme === "dark" ? (
//                 <Sun className="w-5 h-5 text-yellow-500" />
//             ) : (
//                 <Moon className="w-5 h-5 text-indigo-600" />
//             )}
//         </button>
//     );
// }




/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
    const [mounted, setMounted] = useState(false);
    const { theme, resolvedTheme, setTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="p-2 w-10 h-10" />;
    }

    const isDark = (resolvedTheme ?? theme) === "dark";

    return (
        <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="p-2 rounded-full bg-white/80 dark:bg-white/10 hover:bg-blue-50 dark:hover:bg-white/15 transition-all duration-300 border border-blue-500/20 dark:border-white/15 backdrop-blur-md"
            aria-label="Toggle theme"
        >
            {isDark ? (
                <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-sky-300" />
            ) : (
                <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            )}
        </button>
    );
}
