"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Stethoscope, House } from "lucide-react";


const tabs = [
    {
        id: "duenos",
        icon: User,
        label: "Para dueños",
        bullets: [
        "Historial médico completo de tu mascota en un solo lugar",
        "Recordatorios de vacunas, desparasitaciones y citas",
        "Conecta directamente con tu veterinaria de confianza",
        "Gana Perripuntos por cada acción de cuidado",
        ],
        mockupBg: "bg-brand/10",
        mockupLabel: "Perfil de Max",
    },
    {
        id: "veterinarias",
        icon: Stethoscope,
        label: "Para veterinarias",
        bullets: [
        "Gestiona el historial de todos tus pacientes desde una app",
        "Envía recordatorios automáticos a los dueños",
        "Agenda y confirma citas sin llamadas telefónicas",
        "Aumenta la retención con seguimiento post-consulta",
        ],
        mockupBg: "bg-deep/10",
        mockupLabel: "Dashboard veterinaria",
    },
    {
        id: "cuidadores",
        icon: House,
        label: "Para cuidadores",
        bullets: [
        "Recibe solicitudes de cuidado con perfil completo de la mascota",
        "Accede al historial médico antes de cada servicio",
        "Comunícate con el dueño en tiempo real",
        "Construye tu reputación con reseñas verificadas",
        ],
        mockupBg: "bg-accent/10",
        mockupLabel: "Panel del cuidador",
    },
];

export default function Usuarios() {
    const [activeTab, setActiveTab] = useState("duenos");
    const activeData = tabs.find((t) => t.id === activeTab)!;

    return (
        <section id="experiencia" className="bg-background pt-12 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

            <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">
                Experiencia
            </p>
            <h2 className="text-3xl font-bold text-deep sm:text-4xl">
                Una app que sirve a todos
            </h2>
            </div>

            {/* Tabs */}
            <div className="mb-10 flex justify-center gap-2">
            {tabs.map((tab) => (
                <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    activeTab === tab.id
                    ? "bg-deep text-white shadow-md"
                    : "bg-foreground/8 text-foreground/60 hover:bg-foreground/12 hover:text-deep"
                }`}
                >
                <tab.icon size={14} className="inline mr-1.5" />{tab.label}
                </button>
            ))}
            </div>

            {/* Contenido animado */}
            <AnimatePresence mode="wait">
            <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.25 }}
                className="grid items-center gap-10 lg:grid-cols-2"
            >
                {/* Mockup placeholder */}
                <div
                className={`flex h-80 items-center justify-center rounded-4xl border border-foreground/8 ${activeData.mockupBg}`}
                >
                <div className="text-center">
                    <p className="mt-4 text-sm font-medium text-foreground/50">
                    {activeData.mockupLabel}
                    </p>
                    <p className="mt-1 text-xs text-foreground/30">
                    Mockup de la app - próximamente
                    </p>
                </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-5">
                {activeData.bullets.map((bullet, i) => (
                    <motion.li
                    key={bullet}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.07 }}
                    className="flex items-start gap-4"
                    >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">
                        {i + 1}
                    </span>
                    <p className="text-base text-foreground/75 leading-relaxed">{bullet}</p>
                    </motion.li>
                ))}
                </ul>
            </motion.div>
            </AnimatePresence>

        </div>
        </section>
    );
}
