type Technology = {
    name: string;
    icon?: string;
    logo?: string;
};

type SkillCategory = {
    category: string;
    technologies: Technology[];
};

export const skills: SkillCategory[] = [
    {
        category: 'Programming Languages',
        technologies: [
            { name: 'Python', icon: 'python' },
            { name: 'JavaScript', icon: 'javascript' },
            { name: 'TypeScript', icon: 'typescript' }
        ]
    },
    {
        category: 'Frameworks & Libraries',
        technologies: [
            { name: 'React', icon: 'react' },
            { name: 'Angular', icon: 'angularjs' },
            { name: 'React Native', icon: 'react' },
            { name: 'Node.js', icon: 'nodejs' },
            { name: 'Express.js', logo: 'express' },
            { name: 'Redux Toolkit', icon: 'redux' },
            { name: 'Django', icon: 'django' },
            { name: 'Flask', icon: 'flask' },
            { name: 'Streamlit', icon: 'streamlit' },
            { name: 'Gradio', logo: 'gradio' }
        ]
    },
    {
        category: 'Data Engineering',
        technologies: [
            { name: 'PySpark', icon: 'apachespark' },
            { name: 'Apache Kafka', icon: 'apachekafka' },
            { name: 'Databricks', logo: 'databricks' },
            { name: 'Snowflake', logo: 'snowflake' },
            { name: 'ETL', logo: 'etl' }
        ]
    },
    {
        category: 'Databases & Cloud',
        technologies: [
            { name: 'Cypher', icon: 'neo4j' },
            { name: 'PostgreSQL', icon: 'postgresql' },
            { name: 'MongoDB', icon: 'mongodb' },
            { name: 'SQL Server', icon: 'microsoftsqlserver' },
            { name: 'Neo4j', icon: 'neo4j' },
            { name: 'Firebase', icon: 'firebase' },
            { name: 'AWS S3', logo: 'amazons3' }
        ]
    },
    {
        category: 'Data Analytics & Visualization',
        technologies: [
            { name: 'Pandas', icon: 'pandas' },
            { name: 'NumPy', icon: 'numpy' },
            { name: 'Matplotlib', icon: 'matplotlib' },
            { name: 'Power BI', logo: 'powerbi' },
            { name: 'DAX', logo: 'dax' },
            { name: 'Power Query', logo: 'powerquery' },
            { name: 'Tableau', logo: 'tableau' },
            { name: 'Excel', logo: 'excel' }
        ]
    },
    {
        category: 'Machine Learning',
        technologies: [
            { name: 'Scikit-learn', icon: 'scikitlearn' },
            { name: 'TensorFlow', logo: 'tensorflow' },
        ]
    }
];