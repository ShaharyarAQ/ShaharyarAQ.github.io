import { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import { ArrowDown, Download } from 'lucide-react';
import { profile } from '../data/profile';
export default function Hero() {
    return <section id="home" className="hero"><div className="eyebrow">
        <span className="status-dot" /> {profile.location} · Open to opportunities and relocation</div>
        <h1>Shaharyar Ahmad Qureshi<span className="accent"></span></h1>
        <div className="role">Software & Data Engineer</div>
        <p className="lead mt-4" style={{ textAlign: 'justify' }}>{profile.intro}</p>
        <div className="d-flex flex-wrap gap-3 mt-4">
            <Button className="hero-button" variant="primary" onClick={() => document.getElementById('projects')?.scrollIntoView()}>Explore projects <ArrowDown size={17} /></Button>
            <Button className="hero-button" variant="primary" target="_blank" href={profile.linkedin}>Linkedin</Button>
            <Button className="hero-button" variant="primary" target="_blank" href={profile.github}>Github</Button>
        </div>
        {/* <div className="metrics">
            <div>
                <strong>Software</strong>
                <span>Web & Mobile Development</span>
            </div>
            <div>
                <strong>Data</strong>
                <span>Engineering & Analytics</span>
            </div>
            <div>
                <strong>AI & ML</strong>
                <span>Intelligent Systems</span>
            </div>
        </div> */}
    </section>
}
