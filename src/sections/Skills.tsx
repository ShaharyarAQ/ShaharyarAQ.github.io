import { Row, Col, Card } from 'react-bootstrap';
import Section from '../components/Section';
import { skills } from '../data/skills';

export default function Skills() {
    return <Section id="skills" label="Skills" title="Technical expertise">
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
}
