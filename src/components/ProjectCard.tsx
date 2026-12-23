import { Card } from 'react-bootstrap';
import { ArrowUpRight, Database, ChartNoAxesCombined, Brain, Monitor, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../types/project';
export default function ProjectCard({ project: p }: { project: Project }) {

    const Icon = p.category === 'Data Engineering' ?
        Database : p.category === 'Data Analysis' ?
            ChartNoAxesCombined : p.category === 'Machine Learning' ?
                Brain : p.category === 'Web Applications' ?
                    Monitor : Smartphone;

    return <Card className="project-card h-100">
        <div className="project-art">{p.image ? <img src={p.image} alt={p.title} />
            : <><Icon size={64} strokeWidth={1.2} />
                <span>
                    {p.id} / {p.category}
                </span>
            </>
        }
        </div>
        <Card.Body className="d-flex flex-column p-4">
            <div className="eyebrow mb-2">{p.category}
            </div>
            <Card.Title as="h3">{p.title}
            </Card.Title>
            <Card.Text>{p.description}
            </Card.Text>
            <div className="tags mb-4">{p.technologies.map(t => <span key={t}>{t}</span>)}
            </div>
            <Link className="project-link mt-auto" to={`/projects/${p.id}`}>View case study <ArrowUpRight size={17} />
            </Link>
        </Card.Body>
    </Card>
}
