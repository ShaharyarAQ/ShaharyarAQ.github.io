import { useState } from 'react';
import { Row, Col, Button } from 'react-bootstrap';
import Section from '../components/Section';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

export default function Projects() {
    const [filter, setFilter] = useState('All Projects');
    const categories = [
        'All Projects',
        ...new Set(projects.map(p => p.category))
    ];

    return (
        <Section id="projects" label="Selected work" title="Projects">
            <p>Explore my work across data and software engineering.</p>

            <div className="d-flex flex-wrap gap-2 my-4" aria-label="Project filters">
                {categories.map(c => (
                    <Button
                        key={c}
                        className="project-filter-btn"
                        variant={filter === c ? 'primary' : 'outline-secondary'}
                        aria-pressed={filter === c}
                        onClick={() => setFilter(c)}
                    >
                        {c}
                    </Button>
                ))}
            </div>

            <Row className="g-4">
                {projects
                    .filter(p => filter === 'All Projects' || p.category === filter)
                    .map(p => (
                        <Col key={p.id} xs={12} md={6} lg={4}>
                            <ProjectCard project={p} />
                        </Col>
                    ))}
            </Row>
        </Section>
    );
}
