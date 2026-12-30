export const profile = {
    name: 'Rahul Dalvi',
    initials: 'RD',
    title: 'Senior Software Engineer',
    location: 'Mumbai, India',
    links: [
        { label: 'Email', href: 'mailto:rahuldalvi1999@gmail.com' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rahuldalvi99/' },
        { label: 'GitHub', href: 'https://github.com/rahuldalvi05' }
    ]
};

export const roles = [
    {
        id: 'johnson-and-johnson',
        name: 'Johnson & Johnson',
        duration: 'Aug 2025 - Present',
        role: 'Senior Software Engineer',
        location: 'Hyderabad, India',
        highlights: [
            'Lead development of an agentic AI chatbot and on-demand dashboards for clinical operations, using LangGraph, Python, and FastAPI with live data retrieval and filtering.',
            'Lead a technology portfolio management project covering product groups, budgets, and internal and external staffing, and contributed to its AI assistant.',
            'Led a cross-functional iOS and Angular team and introduced GitHub Copilot and Cursor into sprint workflows.',
            'Designed microservices with AWS Lambda, EKS, and Valkey for enterprise platforms.',
            'Implemented OAuth 2.0 and OpenID Connect single sign-on and fine-grained API authorization.',
            'Modernized the platform with .NET 8, C#, and Angular and established shared component libraries and REST API standards.'
        ]
    },
    {
        id: 'two95',
        name: 'Two95 International Inc',
        duration: 'Jan 2024 - Jul 2025',
        role: 'Software Engineer II',
        location: 'Remote, India',
        highlights: [
            'Built a clinical NLP product with .NET Core and Angular to automate insight extraction.',
            'Deployed event-driven ingestion with AWS Lambda and API Gateway.',
            'Built Angular dashboard components with a focus on rendering efficiency and user experience.',
            'Automated workflows that support trial enrollment.'
        ]
    },
    {
        id: 'ltimindtree',
        name: 'LTIMindtree',
        duration: 'Jul 2021 - Dec 2023',
        role: 'Software Engineer I',
        location: 'Mumbai, India',
        highlights: [
            'Built a .NET Core data hub that unified legacy R&D platforms.',
            'Developed asynchronous microservices designed for high concurrency and low latency.',
            'Optimized MySQL queries and integrated AWS S3.',
            'Automated schema migrations and deployments with Liquibase and CI/CD, eliminating database deployment downtime.'
        ]
    }
];

export const projects = [
    { name: 'LifeSpire', description: 'A React Native app that uses reported symptoms to predict possible conditions.', url: 'https://github.com/LifeSpireBe/LifeSpire-DiseasePredictor' },
    { name: 'CyberBullying', description: 'A Python and scikit-learn project that classifies bullying in tweets.', url: 'https://github.com/rahuldalvi05/CyberBullying' },
    { name: 'Monument Recognition', description: 'An image classification project built with TensorFlow to identify monuments.', url: 'https://github.com/rahuldalvi05/MonumentRecognition' },
    { name: 'Restaurant Search', description: 'A React Native app that uses the Yelp API to find restaurants by price.', url: 'https://github.com/rahuldalvi05/Restaurant-Search-App' }
];

export const skillGroups = [
    {
        title: 'AI and full-stack development',
        skills: [
            'LangGraph, LangChain, OpenAI APIs, FastAPI, and prompt engineering',
            'Python, C#, TypeScript, JavaScript, SQL, Java, and C',
            '.NET Core and .NET 8, REST APIs, Angular, HTML5, and CSS3',
            'Engineering leadership, Agile/Scrum, mentorship, Cursor, and GitHub Copilot'
        ]
    },
    {
        title: 'Cloud, DevOps, and data',
        skills: [
            'AWS Lambda, EKS, S3, and Valkey, along with Azure',
            'Distributed systems, microservices, Docker, Kubernetes, and Jenkins',
            'PostgreSQL, MySQL, MongoDB, and Snowflake'
        ]
    }
];
