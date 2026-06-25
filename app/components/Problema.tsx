"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatProps {
    target: number;
    suffix: string;
    prefix?: string;
    label: string;
}

function AnimatedStat({ target, suffix, prefix = "", label }: StatProps) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    useEffect(() => {
        if (!inView) return;

        const duration = 1800;
        const steps = 60;
        const increment = target / steps;
        let current = 0;

        const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
            setCount(target);
            clearInterval(interval);
        } else {
            setCount(Math.floor(current));
        }
        }, duration / steps);

        return () => clearInterval(interval);
    }, [inView, target]);

    return (
        <div ref={ref} className="text-center">
        <p className="text-5xl font-bold text-deep lg:text-6xl">
            {prefix}{count}{suffix}
        </p>
        <p className="mt-3 text-base text-foreground/60 lg:text-lg">{label}</p>
        </div>
    );
}

export default function Problema() {
    const titleRef = useRef<HTMLDivElement>(null);
    const titleInView = useInView(titleRef, { once: true, margin: "-60px" });

    return (
        <section id="problema" className="bg-background pt-24 pb-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

            {/* Pregunta central */}
            <motion.div
            ref={titleRef}
            initial={{ opacity: 0, y: 24 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
            >
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand">
                Por qué importa
            </p>
            <h2 className="text-3xl font-bold leading-tight text-deep sm:text-4xl lg:text-5xl">
                ¿Cuándo fue la última vacuna de tu perro?{" "}
                <span className="text-brand">¿Lo recuerdas con certeza?</span>
            </h2>
            <p className="mt-6 text-lg text-foreground/60">
                La mayoría de dueños en El Salvador no tiene manera fácil de saberlo.
                El historial médico de sus mascotas vive en papeles, chats de WhatsApp
                o simplemente en el olvido.
            </p>
            </motion.div>

            {/* Divisor */}
            <div className="my-16 h-px bg-foreground/10" />

            {/* Estadísticas */}
            <div className="grid gap-12 md:grid-cols-3">
            <AnimatedStat
                target={70}
                suffix="%"
                prefix="+"
                label="de dueños pierden el historial médico de su mascota"
            />
            <AnimatedStat
                target={3}
                suffix=" de cada 5"
                label="citas veterinarias se olvidan o se reprograman por falta de recordatorios"
            />
            <AnimatedStat
                target={0}
                suffix=""
                label="apps de mascotas hechas específicamente para El Salvador"
            />
            </div>

        </div>
        </section>
    );
}
