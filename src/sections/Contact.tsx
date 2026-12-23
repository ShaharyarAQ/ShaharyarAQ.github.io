import { Button } from 'react-bootstrap';
import Section from '../components/Section';
import { profile } from '../data/profile';

export default function Contact() {
    return <Section id="contact" label="Contact" title="Let's connect">
        <p className="lead">Open to opportunities in software engineering, data engineering, analytics and machine learning.</p>
        <div className="d-flex flex-wrap gap-3">
            <Button href={`mailto:${profile.email}`}>Email me</Button>
            <Button variant="outline-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</Button>
            {profile.github && <Button variant="outline-secondary" href={profile.github}>GitHub ↗</Button>}</div>
    </Section>
}
