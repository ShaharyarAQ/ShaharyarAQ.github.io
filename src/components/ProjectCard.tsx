import { Card } from 'react-bootstrap';
import {
    Database,
    ChartNoAxesCombined,
    Brain,
    Monitor,
    Smartphone,
    FolderCode
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';

const categoryIcons: Record<string, LucideIcon> = {
    'Data Engineering': Database,
    'Data Analysis': ChartNoAxesCombined,
    'Machine Learning': Brain,
    'Web Applications': Monitor,
    'Mobile Applications': Smartphone
};

export default function ProjectCard({ project: p }: { project: Project }) {

    const Icon = categoryIcons[p.category] ?? FolderCode;

    return (
        <Link
            to={`/projects/${p.id}`}
            className="project-card-link"
            aria-label={`View project: ${p.title}`}
        >
            <Card className="project-card h-100">
                <div className="project-art">
                    {p.image ? (
                        <img src={p.image} alt={p.title} />
                    ) : (
                        <>
                            <Icon size={48} strokeWidth={1.2} />
                            <span>{p.category}</span>
                        </>
                    )}
                </div>

                <Card.Body className="d-flex flex-column p-3">
                    <Card.Title as="h3">
                        {p.title}
                    </Card.Title>

                    <Card.Text className="mb-0" style={{ textAlign: 'justify' }}>
                        {p.description}
                    </Card.Text>
                </Card.Body>
            </Card>
        </Link>
    );
}