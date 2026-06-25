"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled
            ? "bg-background/90 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
        >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
            <a
            href="#"
            className={`text-xl font-bold tracking-wide transition-colors duration-300 ${scrolled ? "text-deep" : "text-white"}`}
            >
            Pawie
            </a>

            <nav className={`hidden gap-8 text-sm font-medium md:flex transition-colors duration-300 ${scrolled ? "text-foreground/70" : "text-white/80"}`}>
            <a href="#problema" className="transition hover:text-brand">
                Por qué importa
            </a>
            <a href="#experiencia" className="transition hover:text-brand">
                Experiencia
            </a>
            <a href="#comunidad" className="transition hover:text-brand">
                Comunidad
            </a>
            </nav>

            <a
            href="#waitlist"
            className={`hidden rounded-full px-5 py-2 text-sm font-semibold text-white transition md:block ${scrolled ? "bg-deep hover:bg-brand" : "bg-white/15 hover:bg-white/25 backdrop-blur-sm"}`}
            >
            Únete
            </a>
        </div>
        </header>
    );
}
