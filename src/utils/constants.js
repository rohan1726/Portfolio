export const PERSONAL_INFO = {
    name: "Rohan Bhalkar",
    title: "Full Stack Developer",
    email: "rohanbhalkar92@gmail.com",
    phone: "+91 8080184596",
    location: "Chh. Sambhajinagar, Maharashtra",
    tagline: "Passionate about building responsive UIs and robust developer tools",
    resume: '/Resume_PG.pdf',
    web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || 'YOUR_ACCESS_KEY_HERE',
    bio: [
        "I'm a passionate Software Developer specializing in frontend development with React JS, TypeScript, and full-stack integrations. I have hands-on experience designing responsive user interfaces and programming modular backend architectures.",
        "Completed my Master of Computer Applications (MCA) in Cloud Computing at Parul University, I focus on translating complex logic into clean, maintainable code, optimized style layouts, and secure API mechanisms.",
        "With professional internship experience and a portfolio ranging from Binance futures trading bots to native drag-and-drop task boards, I combine robust engineering with intuitive design aesthetics."
    ]
};

export const SOCIAL_LINKS = {
    github: 'https://github.com/rohan1726',
    linkedin: 'https://www.linkedin.com/in/rohan-bhalkar-1ba9b6351',
    twitter: '',
    facebook: '',
    instagram: 'https://www.instagram.com/rohan_bhalkar16?igsh=eDRzbzZvbWo0dml0'
};

export const STATS = [
    { label: 'Internship Experience', value: '1 Year' },
    { label: 'Projects Completed', value: '10+' },
    { label: 'Technologies Mastered', value: '12+' },
];

export const ABOUT_STATS = [
    { label: 'Projects Built', value: '12+' },
    { label: 'Code Commits', value: '200+' },
    { label: 'GitHub Repos', value: '20+' },
];

export const NAV_LINKS = [
    { path: '/about', label: 'About' },
    { path: '/skills', label: 'Skills' },
    { path: '/projects', label: 'Projects' },
    { path: '/services', label: 'Services' },
    { path: '/contact', label: 'Contact' }
];

console.log("Constants loaded: PERSONAL_INFO.web3formsKey is", PERSONAL_INFO.web3formsKey);



