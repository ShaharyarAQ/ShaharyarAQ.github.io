import { Row, Col, Card } from 'react-bootstrap';
import Section from '../components/Section';
import { education } from '../data/profile';
import { GraduationCap, MapPin } from 'lucide-react';

export default function Education() {
    return <Section id="education" label="Education" title="Academic background">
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
}
