import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import Hero from '../sections/Hero';
import Projects from '../sections/Projects';
import Section from '../components/Section';
import { experience } from '../data/experience';
import { skills } from '../data/skills';
import { profile, education } from '../data/profile';
import { GraduationCap, MapPin } from 'lucide-react';

export default function Home() {

    const location = useLocation();
    const [showMore, setShowMore] = useState(false);

    useEffect(() => {
        const id = location.state?.section;
        if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
        else window.scrollTo(0, 0)
    }, [location]);

    return <Container fluid as="main" className="px-3 px-md-4 px-lg-5">
        <Hero />
        <Section id="about" label="About" title="Engineering across disciplines">

            <p className="lead" style={{ textAlign: 'justify' }}>
                My background brings together two areas of technology that genuinely
                interest me: software engineering and data science. With a Bachelor's
                in Computer Science and over three years of experience in software
                development, I have worked on everything from custom web and mobile
                applications to enterprise-level business management systems. These
                experiences have given me a strong foundation in designing, developing
                and delivering software solutions that address real business needs.
            </p>

            {showMore && (
                <>
                    <p className="lead" style={{ textAlign: 'justify' }}>
                        My growing interest in machine learning and data-driven
                        technologies motivated me to pursue a Master's in Data and
                        Intelligence for Smart Systems at Claude Bernard University
                        Lyon 1 in France. Throughout my Master's, I expanded my
                        expertise in data engineering, distributed computing, business
                        intelligence and machine learning. My research experience at
                        LIRIS also introduced me to the challenges of graph data
                        integration, complex transformations and large-scale data
                        processing.
                    </p>

                    <p className="lead" style={{ textAlign: 'justify' }}>
                        I enjoy exploring different areas of technology and
                        understanding how they can complement one another. Whether
                        developing a software application, designing a data pipeline,
                        analysing complex datasets or implementing a predictive model,
                        I approach each challenge with curiosity, analytical thinking
                        and a focus on practical solutions.
                    </p>

                    <p className="lead" style={{ textAlign: 'justify' }}>
                        I am continuously looking to broaden my technical knowledge,
                        take on new challenges and contribute to meaningful projects.
                        I am particularly interested in opportunities where I can
                        apply my multidisciplinary background while continuing to
                        grow as an engineer.
                    </p>
                </>
            )}

            <Button
                variant="link"
                className="show-more-btn p-0"
                onClick={() => setShowMore(!showMore)}
                aria-expanded={showMore}
            >
                {showMore ? 'Show less' : 'Show more'}
            </Button>

        </Section>

        <Section
            id="experience"
            label="Experience"
            title="Professional journey"
        >
            {experience.map(({ period, title, company, description }) => (
                <Row key={company} className="timeline g-3">

                    <Col md={3} className="muted">
                        {period}
                    </Col>

                    <Col>
                        <h3>{title}</h3>

                        <div className="accent mb-3">
                            {company}
                        </div>

                        <ul className="experience-list">
                            {description.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </Col>

                </Row>
            ))}
        </Section>

        <Section id="education" label="Education" title="Academic background">
            <Row className="g-4">
                {education.map(e => (
                    <Col md={6} key={e.degree}>
                        <Card className="education-card h-100 p-4">

                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <div className="education-icon">
                                    <GraduationCap size={30} />
                                </div>
                                <span className="muted">{e.period}</span>
                            </div>

                            <h3 className="mb-3">{e.degree}</h3>

                            <div className="accent fw-semibold mb-2">
                                {e.school}
                            </div>

                            <div className="muted d-flex align-items-center gap-2 mb-4">
                                <MapPin size={16} />
                                {e.location}
                            </div>

                            <div className="education-grade mt-auto">
                                <small className="muted">{e.gradeLabel}</small>
                                <div className="fs-4 fw-bold">{e.grade}</div>
                            </div>

                        </Card>
                    </Col>
                ))}
            </Row>
        </Section>

        <Section id="skills" label="Skills" title="Technical expertise">
            <Row className="g-4">
                {skills.map(({ category, technologies }) => (
                    <Col md={6} key={category}>
                        <Card className="h-100 p-4 skill-card">

                            <h3 className="mb-4">{category}</h3>

                            <div className="skills-grid">
                                {technologies.map(tech => (
                                    <div className="skill-item" key={tech.name}>

                                        {tech.logo ? (
                                            <img
                                                src={`${import.meta.env.BASE_URL}icons/${tech.logo}.svg`}
                                                alt=""
                                                className="skill-logo"
                                            />
                                        ) : (
                                            <i
                                                className={`devicon-${tech.icon}-plain colored`}
                                                aria-hidden="true"
                                            />
                                        )}

                                        <span>{tech.name}</span>

                                    </div>
                                ))}
                            </div>

                        </Card>
                    </Col>
                ))}
            </Row>
        </Section>


        <Projects />
        <Section id="contact" label="Contact" title="Let's connect">
            <p className="lead">Open to opportunities in software engineering, data engineering, analytics and machine learning.</p>
            <div className="d-flex flex-wrap gap-3">
                <Button href={`mailto:${profile.email}`}>Email me</Button>
                <Button variant="outline-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</Button>
                {profile.github && <Button variant="outline-secondary" href={profile.github}>GitHub ↗</Button>}</div>
        </Section>
    </Container>
}
