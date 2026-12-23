import { Row, Col } from 'react-bootstrap';
import Section from '../components/Section';
import { experience } from '../data/experience';


export default function Experience() {
    return <Section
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
}
