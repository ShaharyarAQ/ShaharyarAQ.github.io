import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import Hero from '../sections/Hero';
import Projects from '../sections/Projects';
import Section from '../components/Section';
import { experience } from '../data/experience';
import { skills } from '../data/skills';
import { profile, education } from '../data/profile';
export default function Home() {
    const location = useLocation();
    useEffect(() => {
        const id = location.state?.section;
        if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
        else window.scrollTo(0, 0)
    }, [location]);

    return <Container fluid as="main" className="px-3 px-md-4 px-lg-5">
        <Hero />
        <Section id="about" label="About" title="Engineering across disciplines.">
            <p className="lead">I combine professional full-stack development experience with graduate training in data engineering, analytics and machine learning. My work spans web and mobile applications, graph data integration, streaming systems and predictive models.</p>
        </Section>
        <Section id="experience" label="02 / Experience" title="Professional journey.">
            {experience.map(([period, title, company, description]) =>
                <Row key={company} className="timeline g-3"><Col md={3} className="muted">{period}</Col><Col><h3>{title}</h3>
                    <div className="accent">{company}</div>
                    <p>{description}</p>
                </Col>
                </Row>
            )}
        </Section>
        <Section id="education" label="03 / Education" title="Academic background.">
            <Row className="g-3">{education.map(e =>
                <Col md={6} key={e.degree}>
                    <Card className="h-100 p-4"><small>{e.period}</small><h3>{e.degree}</h3><p>{e.school}</p></Card>
                </Col>)}</Row>
        </Section>
        <Section id="skills" label="04 / Toolkit" title="Technical skills."><Row className="g-3">
            {skills.map(([category, stack]) =>
                <Col md={6} key={category}>
                    <Card className="h-100 p-4"><h3>{category}</h3><div className="tags">{stack.split(', ').map(t => <span key={t}>{t}</span>)}</div></Card>
                </Col>
            )}
        </Row>
        </Section>
        <Projects />
        <Section id="contact" label="06 / Contact" title="Let's connect.">
            <p className="lead">Open to opportunities in software engineering, data engineering, analytics and machine learning.</p>
            <div className="d-flex flex-wrap gap-3">
                <Button href={`mailto:${profile.email}`}>Email me</Button>
                <Button variant="outline-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</Button>
                {profile.github && <Button variant="outline-secondary" href={profile.github}>GitHub ↗</Button>}</div>
        </Section>
    </Container>
}
