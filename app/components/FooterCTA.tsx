"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PawPrint } from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function FooterCTA() {
    const [email, setEmail] = useState("");
    const [enviado, setEnviado] = useState(false);
    const [loading, setLoading] = useState(false);
    const [count, setCount] = useState<number | null>(null);

    useEffect(() => {
        fetch(`${API}/waitlist/count`)
        .then((res) => res.json())
        .then((data) => setCount(data.count))
        .catch(() => {});
    }, []);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);
        try {
        const res = await fetch(`${API}/waitlist`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });
        if (res.ok) {
            setEnviado(true);
            setEmail("");
            setCount((prev) => (prev !== null ? prev + 1 : prev));
        }
        } catch {
        // fallo silencioso por ahora
        } finally {
        setLoading(false);
        }
    }

    return (
        <section id="waitlist" className="bg-background py-28">
        <div className="mx-auto max-w-2xl px-6 text-center lg:px-8">

            <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            >
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">
                Lista de espera
            </p>
            <h2 className="text-3xl font-bold text-deep sm:text-4xl lg:text-5xl">
                Estamos construyendo esto ahora mismo.
            </h2>
            <p className="mt-5 text-base text-foreground/60">
                Sé de los primeros en probar Pawie cuando lancemos. Sin spam, solo la notificación de lanzamiento.
            </p>
            </motion.div>

            <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-10"
            >
            {enviado ? (
                <div className="rounded-2xl border border-brand/20 bg-brand/8 px-8 py-6">
                <PawPrint size={28} className="mx-auto text-brand" />
                <p className="mt-2 font-semibold text-deep">¡Ya estás dentro!</p>
                <p className="mt-1 text-sm text-foreground/60">
                    Te avisaremos en cuanto Pawie esté listo.
                </p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@email.com"
                    className="flex-1 rounded-full border border-foreground/15 bg-white px-6 py-4 text-base text-foreground outline-none transition placeholder:text-foreground/30 focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="shrink-0 rounded-full bg-deep px-8 py-4 text-base font-semibold text-white shadow-lg transition hover:bg-brand hover:shadow-brand/25 disabled:opacity-60"
                >
                    {loading ? "Enviando..." : "Quiero entrar"}
                </button>
                </form>
            )}

            <p className="mt-6 text-sm text-foreground/40">
                {count !== null ? (
                <>
                    Ya somos{" "}
                    <span className="font-semibold text-foreground/70">{count.toLocaleString()}</span>{" "}
                    personas esperando
                </>
                ) : (
                "Únete a la lista de espera"
                )}
            </p>
            </motion.div>

            <div className="mt-20 border-t border-foreground/8 pt-8">
            <p className="text-sm text-foreground/30">
                © {new Date().getFullYear()} Pawie · Hecho en El Salvador
            </p>
            </div>

        </div>
        </section>
    );
}
