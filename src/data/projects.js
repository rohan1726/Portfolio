export const projects = [
    { 
        id: 1,
        title: 'StyleSync',
        description: 'Extract, edit, and export design tokens from any website in seconds. Scrapes any website, analyzes its colors, typography, and spacing, and exports them as design tokens.',
        image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
        category: 'Full-Stack',
        technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'Playwright'],
        githubLink: 'https://github.com/rohan1726/stylesync',
        liveLink: 'https://stylesync1.netlify.app/'
    },
    { 
        id: 2,
        title: 'MERN Auth Boilerplate',
        description: 'Full-stack authentication starter — React + Node.js + MongoDB + JWT. Features secure signup, login, session validation, and protected routes.',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
        category: 'Full-Stack',
        technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'bcrypt'],
        githubLink: 'https://github.com/rohan1726/mern-auth#mern-auth-boilerplate',
        liveLink: 'https://mern-auth-rohan.netlify.app/'
    },
    { 
        id: 3,
        title: 'Kanban Board',
        description: 'A Kanban-style task management board featuring drag & drop tasks, localStorage persistence, search & priority filters, and infinite scroll.',
        image: 'https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?w=800&auto=format&fit=crop&q=80',
        category: 'Web Apps',
        technologies: ['React', 'TypeScript', 'Vite', 'HTML5 Drag & Drop', 'localStorage'],
        githubLink: 'https://github.com/rohan1726/Kanban-board',
        liveLink: 'https://kanban-board-to-do.netlify.app/'
    },
    { 
        id: 4,
        title: 'Binance Trading Bot',
        description: 'A clean, modular Python CLI tool to place orders on Binance Futures Testnet (USDT-M) with structured logging and robust error handling.',
        image: 'https://images.unsplash.com/photo-1624996379697-f01d168b1a52?w=800&auto=format&fit=crop&q=80',
        category: 'Python',
        technologies: ['Python', 'Binance API', 'argparse', 'Logging', 'dotenv'],
        githubLink: 'https://github.com/rohan1726/trading-bot',
        liveLink: ''
    }
];

export const categories = [ 'All', 'Web Apps', 'Full-Stack', 'Python' ];