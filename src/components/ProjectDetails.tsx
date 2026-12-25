import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Container, Carousel } from 'react-bootstrap';
import { projects } from '../data/projects';
import { ArrowLeft } from 'lucide-react';
import { skills } from '../data/skills';

const technologies = skills.flatMap(
    category => category.technologies
);

export default function ProjectDetails() {
    const { id } = useParams();
    const p = projects.find(x => x.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    return (
        <Container as="main" className="detail">
            <Link
                to="/"
                state={{ section: 'projects' }}
                className="back-to-projects"
            >
                <ArrowLeft size={18} />
                <span>Back to projects</span>
            </Link>
            {!p ? (
                <h1>Project not found</h1>
            ) : (
                <>
                    <div className="eyebrow mt-5">
                        {p.category}
                    </div>
                    <h1>{p.title}</h1>
                    <p className="lead" style={{ textAlign: 'justify' }}>{p.description}</p>
                    <div className="project-technologies my-4">
                        {p.technologies.map(t => {
                            const tech = technologies.find(
                                skill => skill.name.toLowerCase() === t.toLowerCase()
                            );

                            return (
                                <div key={t} className="project-technology">
                                    {tech?.logo ? (
                                        <img
                                            src={`${import.meta.env.BASE_URL}icons/${tech.logo}.svg`}
                                            alt=""
                                            className="skill-logo"
                                        />
                                    ) : tech?.icon ? (
                                        <i
                                            className={`devicon-${tech.icon}-plain colored`}
                                            aria-hidden="true"
                                        />
                                    ) : null}

                                    <span>{t}</span>
                                </div>
                            );
                        })}
                    </div>
                    <h2>Implementation</h2>
                    <ul className="detail-list" style={{ textAlign: 'justify' }}>
                        {p.details.map(d => (
                            <li key={d}>{d}</li>
                        ))}
                    </ul>
                    {p.screenshots && p.screenshots.length > 0 && (
                        <section className="project-gallery mt-5">
                            <h2>Project screenshots</h2>
                            <Carousel
                                key={p.id}
                                className="project-carousel"
                                interval={p.screenshots.length > 1 ? 4000 : null}
                                controls={p.screenshots.length > 1}
                                indicators={p.screenshots.length > 1}
                                touch
                                wrap
                                pause="hover"
                            >
                                {p.screenshots.map((image, index) => (
                                    <Carousel.Item key={index}>
                                        <img
                                            src={image}
                                            alt={`${p.title} - Screenshot ${index + 1}`}
                                            className="project-screenshot"
                                        />
                                    </Carousel.Item>
                                ))}
                            </Carousel>
                        </section>
                    )}
                </>
            )}
        </Container>
    );
}