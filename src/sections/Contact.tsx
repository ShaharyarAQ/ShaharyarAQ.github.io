import { Row, Col } from 'react-bootstrap';
import { useState } from 'react';
import { Mail, MapPin, ArrowUpRight, Copy, Check } from 'lucide-react';
import Section from '../components/Section';
import { profile } from '../data/profile';

const contacts = [
    {
        title: 'Email',
        description: profile.email,
        icon: <Mail size={28} />,
        href: `mailto:${profile.email}`
    },
    {
        title: 'LinkedIn',
        description: 'Connect with me professionally',
        icon: <i className="devicon-linkedin-plain" />,
        href: profile.linkedin
    },
    {
        title: 'GitHub',
        description: 'Explore my repositories',
        icon: <i className="devicon-github-original" />,
        href: profile.github
    }
];

export default function Contact() {
    const [copied, setCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error('Failed to copy email:', error);
        }
    };

    return (
        <Section
            id="contact"
            label="Contact"
            title="Let's connect"
        >
            <p className="lead" style={{ textAlign: 'justify' }}>
                I am currently open to opportunities in software
                engineering, data engineering, data analytics and
                machine learning. Whether you have a professional
                opportunity, a potential collaboration or simply
                want to connect, feel free to reach out.
            </p>

            <div className="contact-location my-4">
                <MapPin size={20} />
                <span>
                    Lyon, France · Open to opportunities and relocation
                </span>
            </div>

            <Row className="g-4 mt-2">
                {contacts.map(({ title, description, icon, href }) => (
                    <Col key={title} xs={12} md={4}>
                        <div className="contact-card">
                            <a
                                href={href}
                                className="contact-link"
                                target={title === 'Email' ? undefined : '_blank'}
                                rel="noopener noreferrer"
                            >
                                <div className="contact-icon">
                                    {icon}
                                </div>

                                <div className="contact-content">
                                    <h3>{title}</h3>
                                    <p>{description}</p>
                                </div>

                                {title !== 'Email' && (
                                    <ArrowUpRight
                                        size={20}
                                        className="contact-arrow"
                                    />
                                )}
                            </a>

                            {title === 'Email' && (
                                <button
                                    type="button"
                                    className="contact-copy"
                                    onClick={copyEmail}
                                    title={copied ? 'Copied!' : 'Copy email'}
                                    aria-label={copied ? 'Email copied' : 'Copy email'}
                                >
                                    {copied ? (
                                        <Check size={20} />
                                    ) : (
                                        <Copy size={20} />
                                    )}
                                </button>
                            )}
                        </div>
                    </Col>
                ))}
            </Row>
        </Section>
    );
}