import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'puskaar399@gmail.com',
    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi Puskar, I am reaching out to you because...',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/Puskar-2212' },
    { name: 'LinkedIn', url: 'https://np.linkedin.com/in/puskarkoirala22' },
];

// These groups list tools explicitly shown in the project repositories.
export const MY_STACK = {
    analytics: [
        { name: 'SQL', icon: '/logo/sql.svg' },
        { name: 'Python', icon: '/logo/python.svg' },
        { name: 'Excel', icon: '/logo/excel.svg' },
        { name: 'Power BI', icon: '/logo/power-bi.svg' },
    ],
    frontend: [
        { name: 'HTML & CSS', icon: '/logo/bootstrap.svg' },
        { name: 'JavaScript', icon: '/logo/js.png' },
        { name: 'React', icon: '/logo/react.png' },
        { name: 'Next.js', icon: '/logo/next.png' },
        { name: 'Tailwind CSS', icon: '/logo/tailwind.png' },
    ],
    methods: [
        { name: 'Git', icon: '/logo/git.png' },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Wayfair Customer Segmentation',
        slug: 'wayfair-customer-segmentation-rfm',
        year: 2025,
        description:
            'Customer segmentation analysis using the RFM framework to group customers by recency, frequency, and monetary value and support targeted business decisions.',
        role: 'Analyzed customer purchasing behavior and organized segments to inform retention and marketing strategies.',
        techStack: ['Python', 'Pandas', 'RFM Analysis'],
        thumbnail: '/projects/covers/wayfair.svg',
        images: [],
        sourceCode: 'https://github.com/Puskar-2212/wayfair-customer-segmentation-rfm',
    },
    {
        title: 'SafaStep',
        slug: 'safastep',
        year: 2025,
        description:
            'An eco-friendly social platform that encourages users to take steps toward a cleaner community. The app combines user profiles, posts, likes, comments, and eco-point tracking.',
        role: 'Worked on the mobile client for a multi-part product with a companion API and administration dashboard.',
        techStack: ['React Native', 'Expo', 'JavaScript', 'Python', 'FastAPI', 'MongoDB'],
        thumbnail: '/projects/covers/safastep.svg',
        images: [],
        sourceCode: 'https://github.com/Puskar-2212/safastep_frontend',
    },
    {
        title: 'Marketing Channel Performance Analysis',
        slug: 'marketing-channel-performance-analysis',
        year: 2025,
        description:
            'An analysis of marketing channel performance designed to compare campaign outcomes and help identify where marketing effort and budget are working best.',
        role: 'Evaluated channel metrics and summarized performance in a business-focused analysis.',
        techStack: ['Python', 'Pandas', 'Marketing Analytics'],
        thumbnail: '/projects/covers/marketing.svg',
        images: [],
        sourceCode: 'https://github.com/Puskar-2212/marketing-channel-performance-analysis',
    },
    {
        title: 'Resume Builder',
        slug: 'resume-builder',
        year: 2025,
        description: 'A resume-building application for organizing career information into a polished resume.',
        role: 'Built a resume-focused application to help users present professional experience.',
        techStack: ['JavaScript', 'React', 'Web Application'],
        thumbnail: '/projects/covers/resume-builder.svg',
        images: [],
        sourceCode: 'https://github.com/Puskar-2212/Resumebuilder',
    },
    {
        title: 'AI Engine',
        slug: 'ai-engine',
        year: 2025,
        description: 'An AI application project that brings AI capabilities into a focused user workflow.',
        role: 'Built an application integrating AI capabilities into a user-facing product.',
        techStack: ['JavaScript', 'AI', 'Web Application'],
        thumbnail: '/projects/covers/ai-engine.svg',
        images: [],
        sourceCode: 'https://github.com/Puskar-2212/AI-engine',
    },
];

// CV employment history can be added once its text is confirmed. Do not infer
// employers or dates from the template site.
export const MY_EXPERIENCE = [
    {
        title: 'Frontend Developer',
        company: 'Meroevent',
        duration: 'Jan 2026 – Sep 2026',
        details: [
            'Acted as the link between backend and design teams on meroevent.com, a live event-management platform, translating their requirements into responsive, user-focused features from design through production.',
            'Clarified requirements, flagged gaps and agreed solutions with cross-functional teammates to keep delivery aligned with business and user needs.',
            'Investigated production issues through root-cause analysis, improved application performance and contributed to architecture decisions and code quality.',
        ],
    },
    {
        title: 'Skill Ambassador',
        company: 'ING Skill Academy',
        duration: 'Mar 2024 – Jul 2024',
        details: [
            'Collaborated with teams to plan and deliver promotional activities, communicating with prospective learners to understand their needs and drive engagement.',
        ],
    },
];
