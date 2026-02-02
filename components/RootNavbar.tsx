"use client";

import { ModeToggle } from "./ModeToggle";

const RootNavbar = () => {
    return (
        <header className="fixed inset-x-0 top-0 z-50 bg-background/80 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="mx-auto flex h-14 max-w-7xl items-center justify-end px-4"></div>
            {/* <ModeToggle/> */}
        </header>
    );
};

export default RootNavbar;
