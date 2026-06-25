"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ClipboardList, Star, Gift } from "lucide-react";

const pasos = [
    {
        icon: ClipboardList,
        titulo: "Registra",
        descripcion: "Cada vacuna, cita y acción de cuidado suma puntos automáticamente.",
    },
    {
        icon: Star,
        titulo: "Acumula",
        descripcion: "Tu saldo crece con cada interacción. Sin vencimiento, sin complicaciones.",
    },
    {
        icon: Gift,
        titulo: "Canjea",
        descripcion: "Descuentos en veterinarias, productos y servicios para tu peludo.",
    },
    ];


export default function Perripuntos() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });

    return (
        <section className="relative overflow-hidden py-44">
            {/* Imagen de fondo */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/Recompensas.jpg')" }}
            />
            {/* Overlay coral que tiñe la imagen manteniendo el tono accent */}
            <div className="absolute inset-0 bg-accent/85" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mb-4 text-center">
                    <span className="inline-block rounded-full bg-white/25 px-4 py-1.5 text-sm font-semibold text-deep">
                        Sistema de recompensas
                    </span>
                </div>

                <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className="mb-14 text-center"
                >
                    <h2 className="text-3xl font-bold text-deep sm:text-4xl lg:text-5xl">
                        Cuidar a tu perro no debería<br className="hidden sm:block" /> salir tan caro.
                    </h2>
                    <p className="mt-4 text-base text-deep/70">
                        Por eso creamos los Perripuntos — un sistema donde hacer lo correcto tiene recompensa.
                    </p>
                </motion.div>

                <div ref={ref} className="grid gap-6 md:grid-cols-3">
                    {pasos.map((paso, i) => (
                        <motion.div
                        key={paso.titulo}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.4, delay: i * 0.12 }}
                        className="flex flex-col items-center rounded-[28px] bg-white/30 p-8 text-center backdrop-blur-sm"
                        >
                        <paso.icon size={40} className="mb-4 text-deep/70" />

                        <h3 className="mb-2 text-xl font-bold text-deep">{paso.titulo}</h3>
                        <p className="text-sm leading-relaxed text-deep/65">{paso.descripcion}</p>

                        {i < pasos.length - 1 && (
                            <div className="mt-6 text-2xl font-light text-deep/30 md:hidden">↓</div>
                        )}
                        </motion.div>
                        ))}
                </div>
            </div>
        </section>
    );
}
