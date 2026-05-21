type ExperienceType = {
    role: string;
    company: string;
    companyLogo?: string;
    startDate: string;
    endDate?: string;
    desc: string;
};

type ProjectType = {
    name: string;
    type: string;
    desc: string;
    image?: string;
    stack?: string[];
    github?: string;
    link?: string;
};

type CredentialsType = {
    type: string;
    title: string;
    institution: string;
    date: string;
    credentialLink?: string;
}


export const experiences: ExperienceType[] = [
    {
        role: 'Customer Service & Order Placer',
        company: 'CNM Solutions - DoorDash',
        companyLogo: '/companies/cnm.jpg',
        startDate: 'April 2018',
        endDate: 'June 2019',
        desc: 'Processed 80 to 100 customer orders daily for U.S. clients via outbound calls. Consistently ranked among the top 50 order placers out of 1,000+ employees. Resolved escalations and ensured timely, accurate order fulfillment.',
    },
    {
        role: 'Social Media Manager | Graphic Designer | Front-End Developer',
        company: 'Arthurs Fried Chicken',
        companyLogo: '/companies/afc.png',
        startDate: 'April 2023',
        endDate: 'Present',
        desc: 'Designed and developed a static multi-page website. Created and maintained blog content to improve SEO, increase site visibility, and support page analytics tracking. Automated Facebook customer interactions with Meta Business Suite, handling 10+ weekly inquiries and scheduled content postings. Created marketing publications and Facebook posts, increasing customer engagement by 50% within one year.',
    },
    // {
    //     role: 'Front-End Website Developer',
    //     company: 'Arthurs Fried Chicken',
    //     companyLogo: '/companies/afc.png',
    //     startDate: 'October 2025',
    //     endDate: 'Present',
    //     desc: 'Designed and developed a static multi-page website using HTML, CSS, and JavaScript. Created and maintained blog content to improve SEO, increase site visibility, and support page analytics tracking.',
    // },

];

export const projects: ProjectType[] = [
    {
        name: 'Arthurs Fried Chicken Website',
        desc: 'A static multi-page website for Arthurs Fried Chicken.',
        image: '/projects/afc-web.webp',
        type: 'Client Project',
        stack: ['HTML', 'CSS', 'JavaScript'],
        github: 'https://github.com/Aelex-1/AFC-website',
        link: 'https://afc-website-bice.vercel.app/'
    },
    {
        name: 'Crypto Tracker',
        desc: 'A cryptocurrency tracking web application that allows users to monitor real-time prices, view historical data, and calculate prices. Built with React for the frontend and integrated with the CoinGecko API for live market data.',
        image: '/projects/crypto.webp',
        type: 'Client Project',
        stack: ['React', 'CoinGecko API'],
        github: 'https://github.com/Aelex-1/crypto-tracker',
        link: 'https://crypto-tracker-blush-one.vercel.app/'
    },
    {
        name: 'Disaster Quest',
        desc: 'A hand-sign based game where players use hand gestures to combat various disasters. Built with TensorFlow.js and MediaPipe Hands for real-time gesture recognition, and PyGame for the user interface.',
        image: '/projects/dq.webp',
        type: 'Client Project',
        stack: ['Python', 'TensorFlow.js', 'MediaPipe Hands', 'PyGame', 'OpenCV'],
        github: 'https://github.com/Aelex-1/Disaster-Quest',
    },
];


export const credentials: CredentialsType[] = [
    {
        type: 'College Degree',
        title: 'Bachelor of Science in Computer Engineering',
        institution: 'University of Mindanao - Main Campus',
        date: '2025',
    },
    {
        type: 'Certification',
        title: 'The Complete JavaScript Course 2025: From Zero to Expert!',
        institution: 'Udemy',
        date: '2026',
        credentialLink: 'https://www.udemy.com/certificate/UC-0707db97-01de-47ad-8194-39b948c2689c/?utm_campaign=email&utm_medium=email&utm_source=sendgrid.com',
    }
]
