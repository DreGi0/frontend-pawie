"use client";

import { motion } from "framer-motion";
import { Home, PawPrint, Heart } from "lucide-react";

const cards = [
    {
        icon: Home,
        titulo: "Apoyar refugios",
        descripcion: "Conectamos refugios locales con la comunidad para darles más visibilidad y recursos.",
    },
    {
        icon: PawPrint,
        titulo: "Facilitar adopción",
        descripcion: "Hacemos más fácil encontrar y adoptar mascotas que necesitan un hogar en El Salvador.",
    },
    {
        icon: Heart,
        titulo: "Cuidado más accesible",
        descripcion: "Porque el bienestar animal no debería depender del presupuesto de quien cuida.",
    },
];


export default function ImpactoComunidad() {
    return (
        <section id="comunidad" className="relative overflow-hidden py-52">
        {/* Fondo con overlay */}
        <div className="absolute inset-0 bg-deep" />
        <div
            className="absolute inset-0 opacity-20 bg-cover bg-center"
            style={{ backgroundImage: "url('/Comunidad.jpg')" }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-deep/60 via-deep/80 to-deep/95" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

            <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
            >
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-soft">
                Comunidad
            </p>
            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                Pawie nació en El Salvador,{" "}
                <span className="text-soft">para El Salvador.</span>
            </h2>
            <p className="mt-5 text-base text-white/60">
                No somos una app importada. Entendemos la realidad de tener una mascota aquí.
            </p>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-3">
            {cards.map((card, i) => (
                <motion.div
                key={card.titulo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="rounded-[28px] border border-white/10 bg-white/8 p-8 backdrop-blur-sm"
                >
                <card.icon size={56} className="mb-6 text-brand" />
                <h3 className="mb-3 text-lg font-bold text-white">{card.titulo}</h3>
                <p className="text-sm leading-relaxed text-white/60">{card.descripcion}</p>
                </motion.div>
            ))}
            </div>

        </div>
        </section>
    );
}
