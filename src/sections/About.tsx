import { useState } from 'react';
import Section from '../components/Section';
import { Button } from 'react-bootstrap';

export default function About() {

    const [showMore, setShowMore] = useState(false);

    return <Section id="about" label="About" title="Engineering across disciplines">
        <p className="lead" style={{ textAlign: 'justify' }}>
            My background brings together two areas of technology that genuinely
            interest me: software engineering and data science. With a Bachelor's
            in Computer Science and over three years of experience in software
            development, I have worked on everything from custom web and mobile
            applications to enterprise-level business management systems. These
            experiences have given me a strong foundation in designing, developing
            and delivering software solutions that address real business needs.
        </p>

        {showMore && (
            <>
                <p className="lead" style={{ textAlign: 'justify' }}>
                    My growing interest in machine learning and data-driven
                    technologies motivated me to pursue a Master's in Data and
                    Intelligence for Smart Systems at Claude Bernard University
                    Lyon 1 in France. Throughout my Master's, I expanded my
                    expertise in data engineering, distributed computing, business
                    intelligence and machine learning. My research experience at
                    LIRIS also introduced me to the challenges of graph data
                    integration, complex transformations and large-scale data
                    processing.
                </p>
                <p className="lead" style={{ textAlign: 'justify' }}>
                    I enjoy exploring different areas of technology and
                    understanding how they can complement one another. Whether
                    developing a software application, designing a data pipeline,
                    analysing complex datasets or implementing a predictive model,
                    I approach each challenge with curiosity, analytical thinking
                    and a focus on practical solutions.
                </p>
                <p className="lead" style={{ textAlign: 'justify' }}>
                    I am continuously looking to broaden my technical knowledge,
                    take on new challenges and contribute to meaningful projects.
                    I am particularly interested in opportunities where I can
                    apply my multidisciplinary background while continuing to
                    grow as an engineer.
                </p>
            </>
        )}
        <Button
            variant="link"
            className="show-more-btn p-0"
            onClick={() => setShowMore(!showMore)}
            aria-expanded={showMore}
        >
            {showMore ? 'Show less' : 'Show more'}
        </Button>
    </Section>
}
