"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const nombres = ["Max", "Luna", "Coco", "Mochi", "Simba"];

export default function Hero() {
    const [index, setIndex] = useState(0);
    const [displayed, setDisplayed] = useState("");
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const nombre = nombres[index];
        let timeout: ReturnType<typeof setTimeout>;

        if (!deleting && displayed.length < nombre.length) {
        timeout = setTimeout(() => setDisplayed(nombre.slice(0, displayed.length + 1)), 100);
        } else if (!deleting && displayed.length === nombre.length) {
        timeout = setTimeout(() => setDeleting(true), 1800);
        } else if (deleting && displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 60);
        } else if (deleting && displayed.length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % nombres.length);
        }

        return () => clearTimeout(timeout);
    }, [displayed, deleting, index]);

    return (
        <section className="relative min-h-screen overflow-hidden flex items-center justify-center">

            {/* Video de fondo */}
            <video
                autoPlay
                muted
                loop
                playsInline
                poster="/Hero Image 2.jpg"
                className="absolute inset-0 h-full w-full object-cover"
            >
                <source src="https://res.cloudinary.com/djbf5i59b/video/upload/v1782429763/n4arjoubgzejhfsyhmih.mp4" type="video/mp4" />
            </video>

            {/* Overlay oscuro con gradiente */}
            <div className="absolute inset-0 bg-linear-to-br from-deep/80 via-deep/60 to-brand/50" />

            {/* Degradado de transición inferior */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-b from-transparent to-background" />

            {/* Contenido centrado */}
            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-40 lg:px-8">
                <div className="max-w-2xl">
                    <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-6 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm"
                    >
                    Hecho para El Salvador
                    </motion.p>

                    <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
                    >
                    El lugar donde cuidar a{" "}
                    <span className="inline-block min-w-[5ch] text-soft">
                        {displayed}
                        <span className="animate-pulse">|</span>
                    </span>
                    se vuelve más simple.
                    </motion.h1>

                    <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-6 max-w-xl text-lg leading-8 text-white/70"
                    >
                    Veterinarias, cuidadores y recordatorios médicos, todo en un solo lugar.{" "}
                    <span className="font-semibold text-white">Gratis para los dueños.</span>
                    </motion.p>

                    <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-10 flex flex-wrap justify-start gap-4"
                    >
                    <a
                        href="#waitlist"
                        className="rounded-full bg-soft px-8 py-3.5 font-semibold text-deep transition hover:bg-white"
                    >
                        Únete a la lista de espera
                    </a>
                    <a
                        href="#como-funciona"
                        className="rounded-full border border-white/30 bg-white/10 px-8 py-3.5 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                    >
                        Ver cómo funciona
                    </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
