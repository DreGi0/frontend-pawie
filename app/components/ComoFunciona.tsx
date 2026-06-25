"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Dog, Building2, Star } from "lucide-react";

const pasos = [
    {
        numero: "01",
        icon: Dog,
        titulo: "Registra a tu peludo",
        descripcion: "Crea el perfil de tu mascota con su historial médico, vacunas y datos importantes. Listo en menos de 2 minutos.",
    },
    {
        numero: "02",
        icon: Building2,
        titulo: "Conecta con tu veterinaria",
        descripcion: "Encuentra veterinarias verificadas cerca de ti, agenda citas y recibe recordatorios automáticos.",
    },
    {
        numero: "03",
        icon: Star,
        titulo: "Gana Perripuntos",
        descripcion: "Cada vacuna registrada, cada cita cumplida y cada acción de cuidado te da puntos canjeables por beneficios reales.",
    },
];


export default function ComoFunciona() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });

    return (
        <section id="como-funciona" className="bg-background py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                <div className="mb-16 text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">
                    Cómo funciona
                </p>
                <h2 className="text-3xl font-bold text-deep sm:text-4xl">
                    Tres pasos y listo
                </h2>
                </div>

                <div ref={ref} className="grid gap-8 md:grid-cols-3">
                {pasos.map((paso, i) => (
                    <motion.div
                    key={paso.numero}
                    initial={{ opacity: 0, y: 28 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    className="relative flex flex-col items-center text-center"
                    >
                    {/* Línea conectora entre pasos */}
                    {i < pasos.length - 1 && (
                        <div className="absolute top-10 left-[calc(50%+2.5rem)] hidden h-px w-[calc(100%-5rem)] bg-foreground/10 md:block" />
                    )}

                    <div className="relative mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-deep/8 ring-4 ring-background">
                        <paso.icon size={44} className="text-deep/70" />
                        <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                        {i + 1}
                        </span>
                    </div>

                    <h3 className="mb-3 text-xl font-bold text-deep">{paso.titulo}</h3>
                    <p className="text-base leading-relaxed text-foreground/60">{paso.descripcion}</p>
                    </motion.div>
                ))}
                </div>

            </div>
        </section>
    );
}
