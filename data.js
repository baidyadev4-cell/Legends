const professions = [
    { id: 1, category: 'science', title: 'Technology & Computing', names: 'Jobs · Gates · Musk · Turing · Berners-Lee', count: 11, color: 'var(--color-science)' },
    { id: 2, category: 'science', title: 'Healthcare & Medicine', names: 'Fleming · Pasteur · Curie · Salk · Fauci', count: 50, color: 'var(--color-science)' },
    { id: 3, category: 'service', title: 'Law & Justice', names: 'Mandela · Ginsburg · Marshall · Gandhi · Clooney', count: 42, color: 'var(--color-service)' },
    { id: 4, category: 'science', title: 'Engineering', names: 'Tesla · Edison · Lovelace · Brunel · Musk', count: 38, color: 'var(--color-science)' },
    { id: 5, category: 'business', title: 'Finance & Business', names: 'Buffett · Dalio · Rockefeller · Ma · Tata', count: 65, color: 'var(--color-business)' },
    { id: 6, category: 'arts', title: 'Arts & Creativity', names: 'Da Vinci · Picasso · Kahlo · Banksy · Warhol', count: 55, color: 'var(--color-arts)' },
    { id: 7, category: 'science', title: 'Education & Research', names: 'Einstein · Hawking · Montessori · Feynman · Khan', count: 47, color: 'var(--color-science)' },
    { id: 8, category: 'arts', title: 'Architecture & Design', names: 'Zaha Hadid · Gaudí · Wright · Le Corbusier · Pei', count: 33, color: 'var(--color-arts)' },
    { id: 9, category: 'science', title: 'Aviation & Transport', names: 'Wright Bros · Earhart · Armstrong · Gagarin · Musk', count: 28, color: 'var(--color-science)' },
    { id: 10, category: 'science', title: 'Environment & Science', names: 'Darwin · Goodall · Attenborough · Carson · Sagan', count: 41, color: 'var(--color-science)' },
    { id: 11, category: 'sport', title: 'Sports & Athletics', names: 'Ali · Jordan · Messi · Bolt · Tendulkar', count: 70, color: 'var(--color-sport)' },
    { id: 12, category: 'arts', title: 'Media & Journalism', names: 'Oprah · Cronkite · Amanpour · Woodward · Murdoch', count: 39, color: 'var(--color-arts)' },
    { id: 13, category: 'arts', title: 'Food & Hospitality', names: 'Ramsay · Bourdain · Adrià · Robuchon · Blumenthal', count: 25, color: 'var(--color-arts)' },
    { id: 14, category: 'science', title: 'Agriculture & Farming', names: 'Borlaug · Carver · Swaminathan · Fukuoka · Allen', count: 18, color: 'var(--color-science)' },
    { id: 15, category: 'service', title: 'Defense & Public Service', names: 'Churchill · Mandela · Eisenhower · Annan · Ardern', count: 44, color: 'var(--color-service)' },
    { id: 16, category: 'science', title: 'Biotechnology & Pharma', names: 'Watson · Doudna · Venter · Mullis · Langer', count: 22, color: 'var(--color-science)' },
    { id: 17, category: 'service', title: 'Politics & Governance', names: 'Lincoln · Roosevelt · Churchill · Merkel · Obama', count: 80, color: 'var(--color-service)' },
    { id: 18, category: 'science', title: 'Space & Emerging Tech', names: 'Musk · Hawking · Armstrong · Altman · Hassabis', count: 15, color: 'var(--color-science)' },
    { id: 19, category: 'business', title: 'Manufacturing & Industry', names: 'Ford · Carnegie · Toyota · Walton · Kamprad', count: 32, color: 'var(--color-business)' },
    { id: 20, category: 'service', title: 'Wellness & Lifestyle', names: 'Iyengar · Robbins · Chopra · Wim Hof · Brown', count: 20, color: 'var(--color-service)' }
];

const legendsTech = [
    { id: 'jobs', name: 'Steve Jobs', initials: 'SJ', role: 'Co-founder of Apple · Pioneer of the personal computer revolution', tags: ['Founder', 'Visionary'], category: 'science' },
    { id: 'gates', name: 'Bill Gates', initials: 'BG', role: 'Co-founder of Microsoft · Philanthropist', tags: ['Founder', 'Builder'], category: 'science' },
    { id: 'musk', name: 'Elon Musk', initials: 'EM', role: 'Founder of SpaceX, Tesla, Neuralink · Multi-industry disruptor', tags: ['Founder', 'Builder'], category: 'science' },
    { id: 'turing', name: 'Alan Turing', initials: 'AT', role: 'Father of theoretical computer science and AI', tags: ['Inventor', 'AI'], category: 'science' },
    { id: 'berners-lee', name: 'Tim Berners-Lee', initials: 'TB', role: 'Inventor of the World Wide Web', tags: ['Inventor', 'Builder'], category: 'science' },
    { id: 'zuckerberg', name: 'Mark Zuckerberg', initials: 'MZ', role: 'Co-founder of Facebook · Social media pioneer', tags: ['Founder', 'Builder'], category: 'science' },
    { id: 'torvalds', name: 'Linus Torvalds', initials: 'LT', role: 'Creator of the Linux kernel and Git', tags: ['Builder', 'Leader'], category: 'science' },
    { id: 'huang', name: 'Jensen Huang', initials: 'JH', role: 'Co-founder and CEO of Nvidia · Graphics processing pioneer', tags: ['Founder', 'Leader'], category: 'science' },
    { id: 'page-brin', name: 'Larry Page & Sergey Brin', initials: 'PB', role: 'Co-founders of Google · Search engine pioneers', tags: ['Founder', 'AI'], category: 'science' },
    { id: 'bezos', name: 'Jeff Bezos', initials: 'JB', role: 'Founder of Amazon · E-commerce titan', tags: ['Founder', 'Leader'], category: 'science' },
    { id: 'pichai', name: 'Sundar Pichai', initials: 'SP', role: 'CEO of Alphabet and Google', tags: ['Leader', 'AI'], category: 'science' }
];

const profiles = {
    'jobs': {
        earlyLife: "Born in San Francisco and adopted by Paul and Clara Jobs. He showed an early fascination with electronics, nurtured by his father's workbench. A brief stint at Reed College exposed him to calligraphy, instilling a lifelong appreciation for design and typography. What fundamentally set him apart was his obsession with the intersection of technology and liberal arts—believing computers should be beautiful bicycles for the mind.",
        chokePoints: [
            { year: '1976', title: 'Founding Apple', desc: 'Builds the Apple I with Steve Wozniak in a garage, starting the personal computer revolution.' },
            { year: '1984', title: 'The Macintosh', desc: 'Launches the first mass-market computer with a graphical user interface, though it struggles with sales.' },
            { year: '1985', title: 'Ousted', desc: 'Forced out of Apple after losing a boardroom battle against John Sculley, leading to a decade in wilderness.' },
            { year: '1997', title: 'The Return', desc: 'Comes back to a near-bankrupt Apple, drastically cutting product lines to save the company.' },
            { year: '2007', title: 'The iPhone', desc: 'Unveils a revolutionary device that redefines human communication and instantly renders all other phones obsolete.' }
        ],
        mastery: [
            { icon: '👁️', title: 'Product Vision', desc: 'Uncanny ability to see what consumers wanted before they knew it themselves.' },
            { icon: '✨', title: 'Reality Distortion Field', desc: 'A legendary charisma that convinced his team to achieve the impossible.' },
            { icon: '✒️', title: 'Obsessive Design', desc: 'Uncompromising attention to the smallest details, from typography to the internal layout of a circuit board.' },
            { icon: '🎯', title: 'Ruthless Focus', desc: 'Saying no to a thousand things to make sure the one thing they built was perfect.' }
        ],
        lessons: [
            { quote: 'Innovation distinguishes between a leader and a follower.', meta: 'True leadership requires taking the path others are afraid to tread.' },
            { quote: 'Stay hungry, stay foolish.', meta: 'Never lose your beginner\'s mind, no matter how much success you achieve.' },
            { quote: 'Details matter, it\'s worth waiting to get it right.', meta: 'Perfection is not an accident; it is a conscious, painful choice.' },
            { quote: 'Your time is limited, don\'t waste it living someone else\'s life.', meta: 'Follow your own intuition, even when it defies conventional wisdom.' }
        ]
    },
    'gates': {
        earlyLife: "Raised in Seattle by a prominent family, he gained extraordinary early access to computing time as a teenager at Lakeside School. He famously spent nights reprogramming scheduling software just to put himself in classes with the right girls. Dropping out of Harvard, he didn't just understand code; he understood the business of code. He realized software, not hardware, would be the most valuable commodity in the digital age.",
        twoLives: [
            { title: 'Act I: Building Microsoft', icon: '🏢', desc: 'Ruthlessly building a monopoly, crushing competitors, and putting a PC on every desk.' },
            { title: 'Act II: Giving It Away', icon: '❤️', desc: 'Tackling global health and poverty, applying the same intense focus to eradicating polio as he did to dominating software.' }
        ],
        chokePoints: [
            { year: '1975', title: 'Founding Microsoft', desc: 'Drops out of Harvard to start Micro-Soft with Paul Allen, selling BASIC for the Altair 8800.' },
            { year: '1980', title: 'The IBM Deal', desc: 'Secures the contract of the century to provide the operating system for the IBM PC, while retaining the right to license it to others.' },
            { year: '1995', title: 'Windows 95 & The Internet', desc: 'Launches the most successful OS in history but initially misses the internet wave, forcing a dramatic company-wide pivot.' },
            { year: '1998', title: 'Antitrust Trial', desc: 'Faces the US government in a brutal antitrust lawsuit that threatens to break up Microsoft and deeply damages his reputation.' },
            { year: '2008', title: 'Stepping Down', desc: 'Leaves day-to-day operations at Microsoft to focus entirely on the Bill & Melinda Gates Foundation, redefining his legacy.' }
        ],
        mastery: [
            { icon: '♟️', title: 'Strategic Foresight', desc: 'Seeing the long game of software licensing when everyone else was focused on hardware margins.' },
            { icon: '🔥', title: 'Intensity', desc: 'A relentless, demanding intellectual rigor that pushed his teams to their absolute limits.' },
            { icon: '🔄', title: 'Adaptation', desc: 'The rare ability to shift a massive corporate ship when he realized he was wrong, like his infamous Internet Tidal Wave memo.' },
            { icon: '🕸️', title: 'Systems Thinking', desc: 'Breaking down complex, global problems like disease eradication into measurable, optimizable metrics.' }
        ],
        lessons: [
            { quote: 'Success is a lousy teacher. It seduces smart people into thinking they can\'t lose.', meta: 'Never let your past victories blind you to present threats.' },
            { quote: 'We always overestimate the change that will occur in the next two years and underestimate the change that will occur in the next ten.', meta: 'Patience and persistence compound over decades.' },
            { quote: 'Your most unhappy customers are your greatest source of learning.', meta: 'Criticism is free market research; listen to it closely.' },
            { quote: 'To win big, you sometimes have to take big risks.', meta: 'The greatest rewards lie on the other side of terrifying decisions.' }
        ]
    },
    'musk': {
        earlyLife: "Growing up in Pretoria, South Africa, he was a quiet, bookish child who retreated into science fiction and encyclopedias. He endured severe bullying in school, leading to a highly defensive, driven personality. Moving to North America to avoid mandatory military service in apartheid South Africa, he transferred to UPenn and later dropped out of a Stanford PhD after two days. What made him different was his literal belief that humanity's survival depended on multi-planetary existence—and his willingness to risk everything to make it happen.",
        hisEmpire: [
            { year: '1995', title: 'Zip2', desc: 'Online city guides' },
            { year: '1999', title: 'PayPal', desc: 'Digital payments' },
            { year: '2002', title: 'SpaceX', desc: 'Multi-planetary humanity' },
            { year: '2004', title: 'Tesla', desc: 'Sustainable energy' },
            { year: '2016', title: 'Neuralink', desc: 'Brain-machine interfaces' },
            { year: '2023', title: 'xAI', desc: 'Artificial Intelligence' }
        ],
        chokePoints: [
            { year: '1999', title: 'PayPal Mafia', desc: 'Co-founds X.com, which merges to become PayPal, surviving intense internal coups and paving the way for his fortune.' },
            { year: '2008', title: 'The Darkest Year', desc: 'Faces simultaneous bankruptcy at both Tesla and SpaceX, saving both with his last remaining dollars just days before Christmas.' },
            { year: '2012', title: 'Reaching Orbit', desc: 'SpaceX\'s Falcon 9 successfully docks with the ISS, proving that a private company could do what only superpowers had done.' },
            { year: '2018', title: 'Production Hell', desc: 'Sleeps on the factory floor to fix the Model 3 production line, bringing Tesla back from the brink of collapse.' },
            { year: '2022', title: 'Purchasing Twitter', desc: 'Acquires the social media platform in a highly controversial, chaotic takeover, renaming it X and slashing staff.' }
        ],
        mastery: [
            { icon: '🧠', title: 'First Principles', desc: 'Boiling problems down to their fundamental truths and building up from there, ignoring conventional wisdom.' },
            { icon: '🎲', title: 'Risk Tolerance', desc: 'An almost pathological willingness to put all his chips on the table when everyone else would walk away.' },
            { icon: '🔧', title: 'Engineering Mindset', desc: 'Digging into the lowest-level engineering problems, refusing to be just a manager of other people\'s work.' },
            { icon: '📢', title: 'Narrative Control', desc: 'Using his massive public platform to control media narratives and generate free marketing for his ventures.' }
        ],
        lessons: [
            { quote: 'When something is important enough, you do it even if the odds are not in your favor.', meta: 'Purpose must drive action, not the probability of success.' },
            { quote: 'Constantly think about how you could be doing things better.', meta: 'The feedback loop of relentless self-correction is the key to mastery.' },
            { quote: 'I think it is possible for ordinary people to choose to be extraordinary.', meta: 'Greatness is a series of choices, not a pre-ordained destiny.' },
            { quote: 'If you get up in the morning and think the future is going to be better, it is a bright day.', meta: 'Optimism is a necessary tool for survival in extreme uncertainty.' }
        ]
    }
};
