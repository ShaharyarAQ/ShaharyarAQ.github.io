import { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import { ArrowDown, Download } from 'lucide-react';
import { profile } from '../data/profile';
export default function Hero() {
    return <section id="home" className="hero"><div className="eyebrow">
        <span className="status-dot" /> {profile.location} · Open to opportunities and relocation</div>
        <h1>Shaharyar Ahmad<span className="accent"></span></h1>
        <div className="role">Software & Data Engineer</div>
        <p className="lead mt-4" style={{ textAlign: 'justify' }}>{profile.intro}</p>
        <div className="d-flex flex-wrap gap-3 mt-4">
            <Button className="hero-button" variant="primary" target="_blank" href={profile.linkedin}>Linkedin</Button>
            <Button className="hero-button" variant="primary" target="_blank" href={profile.github}>Github</Button>
        </div>
    </section>
}
