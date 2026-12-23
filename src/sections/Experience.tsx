import { BriefcaseBusiness, FlaskConical, Code2, CalendarDays } from 'lucide-react';
import Section from '../components/Section';
import { experience } from '../data/experience';

const experienceIcons = [FlaskConical, BriefcaseBusiness, Code2];

export default function Experience() {
    return (
        <Section
            id="experience"
            label="Experience"
            title="Professional journey"
        >
            <div className="experience-timeline">
                {experience.map(({ period, title, company, description }, index) => {
                    const Icon = experienceIcons[index] || BriefcaseBusiness;

                    return (
                        <div key={company} className="experience-entry">

                            <div className="experience-marker">
                                <Icon size={24} />
                            </div>

                            <div className="experience-card">

                                <div className="experience-header">
                                    <div>
                                        <h3 className="mb-2">{title}</h3>
                                        <div className="accent fw-semibold">
                                            {company}
                                        </div>
                                    </div>

                                    <div className="experience-period">
                                        <CalendarDays size={16} />
                                        {period}
                                    </div>
                                </div>

                                <ul className="experience-list text-justify">
                                    {description.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>

                            </div>
                        </div>
                    );
                })}
            </div>
        </Section>
    );
}