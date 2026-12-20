import { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import { ArrowDown, Download } from 'lucide-react';
import { profile } from '../data/profile';
export default function Hero() {
    const [role, setRole] = useState(0);
    useEffect(() => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const timer = setInterval(() => setRole(i => (i + 1) % profile.roles.length), 2800);
        return () => clearInterval(timer)
    }, []);

    return <section id="home" className="hero"><div className="eyebrow">
        <span className="status-dot" /> {profile.location} · Open to opportunities</div>
        <h1>Shaharyar Ahmad Qureshi<span className="accent">.</span></h1>
        <div className="role" key={role}>{profile.roles[role]}</div>
        <p className="lead mt-4">{profile.intro}</p>
        <div className="d-flex flex-wrap gap-3 mt-4">
            <Button variant="primary" onClick={() => document.getElementById('projects')?.scrollIntoView()}>Explore projects <ArrowDown size={17} /></Button>
            <Button variant="primary">Linkedin</Button>
            <Button variant="primary">Github</Button>
        </div>
        <div className="metrics"><div><strong>3+</strong><span>Years in software engineering</span></div><div><strong>6</strong><span>Selected projects</span></div><div><strong>MSc</strong><span>Data & Intelligence</span></div></div></section>
}
