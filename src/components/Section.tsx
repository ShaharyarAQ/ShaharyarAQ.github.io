import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
export default function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
    const reduced = useReducedMotion();
    return <motion.section id={id}
        className="section"
        initial={reduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: .45 }}>
        <div className="eyebrow">{label}</div>
        <h2>{title}</h2>
        {children}
    </motion.section>
}
