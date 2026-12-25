import { Button, Row, Col } from 'react-bootstrap';
import { profile } from '../data/profile';

export default function Hero() {
    return (
        <section id="home" className="hero">
            <Row className="align-items-center g-5">

                <Col lg={8} className="order-2 order-lg-1">

                    <div className="eyebrow">
                        <span className="status-dot" />
                        {profile.location} · Open to opportunities and relocation
                    </div>

                    <h1>Shaharyar Ahmad</h1>

                    <div className="role">
                        Software & Data Engineer
                    </div>

                    <p className="lead mt-4" style={{ textAlign: 'justify' }}>
                        {profile.intro}
                    </p>

                    <div className="d-flex flex-wrap gap-3 mt-4">
                        <Button
                            className="hero-social-button"
                            variant="outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={profile.linkedin}
                            aria-label="LinkedIn"
                            title="LinkedIn"
                        >
                            <i className="devicon-linkedin-plain" />
                        </Button>

                        <Button
                            className="hero-social-button"
                            variant="outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={profile.github}
                            aria-label="GitHub"
                            title="GitHub"
                        >
                            <i className="devicon-github-original" />
                        </Button>
                    </div>

                </Col>

                <Col lg={4} className="order-1 order-lg-2 text-center">
                    <img
                        src={`${import.meta.env.BASE_URL}images/Picture.png`}
                        alt="Shaharyar Ahmad"
                        className="hero-image"
                    />
                </Col>

            </Row>
        </section>
    );
}