import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Hero from '../sections/Hero';
import Projects from '../sections/Projects';
import About from '../sections/About';
import Experience from '../sections/Experience';
import Education from '../sections/Education';
import Skills from '../sections/Skills';
import Contact from '../sections/Contact';

export default function Home() {
    const location = useLocation();
    useEffect(() => {
        const id = location.state?.section;
        if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
        else window.scrollTo(0, 0)
    }, [location]);

    return <Container fluid as="main" className="px-3 px-md-4 px-lg-5">
        <Hero />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <Contact />
    </Container>
}
