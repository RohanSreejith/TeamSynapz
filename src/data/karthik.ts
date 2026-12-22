import type {
  MemberProfile,
  MediaAsset,
  MemberProject,
} from '../types/portfolio';
const github = 'https://github.com/Karthik-Unni';
function photo(
  id: string,
  caption: string,
  kindLabel = 'Photograph'
): MediaAsset {
  return {
    id,
    src: '/images/karthik/' + id + '.webp',
    type: 'image',
    alt: caption,
    caption,
    kindLabel,
  };
}
function project(
  title: string,
  role: string,
  description: string,
  stack: string,
  repo?: string
): MemberProject {
  return {
    id: title,
    title,
    year: '2026',
    role,
    description,
    techStack: stack.split(', '),
    githubUrl: repo ? github + '/' + repo : undefined,
    isPlaceholder: false,
  };
}
const tagline =
  'Building intelligent systems, from low-level computation to autonomous AI agents.';
export const karthik: MemberProfile = {
  id: 'member-01',
  index: '01',
  slug: 'karthik-unnikrishnan',
  monogram: 'KU',
  name: 'Karthik Unnikrishnan',
  accentColor: '#9ec5ff',
  isPlaceholder: false,
  role: 'AI/ML Engineer · Software Developer',
  specialtyTag: 'AI, machine learning & agentic systems',
  personalTagline: tagline,
  shortIntro: tagline,
  photo: photo(
    'portrait',
    'Karthik Unnikrishnan working with fellow developers'
  ),
  academicBackground:
    'B.Tech in Computer Science and Engineering (Artificial Intelligence) · Amrita Vishwa Vidyapeetham, Amritapuri Campus',
  location: 'Kerala, India',
  fullBio:
    'I build AI systems at two scales. In LOOM-GPT, I wrote a transformer from scratch to see how model size affects learning. In CogniCore, I work on how characters remember past interactions and use them to make decisions.',
  interests: [
    'Competitive tug of war',
    'Fitness',
    'Trekking and travel',
    'Entrepreneurship',
    'Student mentorship',
  ],
  socials: [
    { platform: 'github', label: 'GitHub', href: github },
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/karthik-unnikrishnan-b40739334/',
    },
    {
      platform: 'website',
      label: 'Portfolio',
      href: 'https://karthik-unni.github.io/',
    },
  ],
  projects: [
    project(
      'LOOM-GPT',
      'Language modelling',
      'I implemented and trained two GPT models on Shakespeare. The four-layer, four-head model (816K parameters) reached a validation loss of about 2.39. The six-layer, six-head model (10.8M) reached 1.63. I also experimented with weaving their outputs.',
      'Python, PyTorch, Transformers, NLP',
      'Loom-gpt'
    ),
    project(
      'CogniCore',
      'Character intelligence',
      'I built memory retrieval and backend APIs for characters whose goals, emotions and relationships evolve across interactions. The system combines TF-IDF with embedding search.',
      'FastAPI, React, Three.js, LLMs',
      'CogniCore'
    ),
    project(
      'CIVIA / NYAYA-VAANI',
      'Legal intelligence',
      'A coordinator brings together four agents that analyse a legal scenario, assess risk, check ethical implications and estimate confidence in the response.',
      'Python, LLMs, Multi-agent systems'
    ),
    project(
      'Hawk-Eye',
      'Construction safety',
      'A vision system for spotting hazards on construction sites. We explored construction datasets and proposed running the detector at the edge on a Raspberry Pi.',
      'Python, Computer vision, Edge AI'
    ),
    project(
      'MinnalQ',
      'Emergency response',
      'A two-stage dispatch system combines classical routing with quantum optimisation to allocate ambulances. An SOS app collects requests and Qubit Lens visualises the optimisation.',
      'Python, Qiskit, QAOA, Android',
      'MinnalQ'
    ),
    project(
      'RESONA',
      'Acoustic intelligence',
      'A convolutional network learns changing patterns in machine sounds. Mahalanobis distance helps flag unfamiliar audio for further review.',
      'PyTorch, CNNs, Continual learning',
      'Resona'
    ),
    project(
      'KTORCH',
      'GPU computing',
      'I wrote CUDA kernels for vector addition and compared naïve and tiled matrix multiplication to study memory use and parallel execution.',
      'CUDA, C/C++'
    ),
    project(
      'F1TENTH Autonomous Racing',
      'Autonomous vehicles',
      'I tested pure pursuit path tracking in simulation, with experimental laps of roughly 70–90 seconds.',
      'ROS 2 Jazzy, Gazebo, Python, LiDAR'
    ),
    project(
      'BuildScan Rover',
      'Robotic inspection',
      'A rover designed to inspect structures for cracks using camera perception and autonomous navigation.',
      'ROS 2, LiDAR, Computer vision, Python'
    ),
    project(
      'KL Dev-Ring',
      'Developer community',
      'I joined a webring connecting developer portfolios across Kerala so visitors can discover other local builders.',
      'Web development',
      'KL-Dev-Ring.github.io'
    ),
  ],
  technicalArsenal: [],
  achievements: [],
  experience: [],
  portfolio: {
    identities: 'Open-Source Contributor · Technical Mentor',
    facts: [
      'AMD ROCm Certified Associate',
      'LFX Mentee at Magma',
      'AI Engineer Intern at Ouantum',
    ],
    stats: [
      ['5×', 'Hackathon podium finishes'],
      ['₹1.4L+', 'Combined team prize awards'],
      ['8', 'Teams mentored'],
      ['2', 'Mentored teams winning'],
    ],
    prizeNote:
      'Team awards from CODEX, Innovate and Startathon. The announced Quantum Hack Day prize is excluded.',
    academicDetails: 'Semester 6 · Class of 2028 · Last reported CGPA 8.6',
    about: [
      'At Team Synapz, I research the problem, design the application architecture and build AI models and backend APIs. I work with teammates to test feasibility, prototype quickly and demonstrate what works.',
      'I want to work where applied AI research meets software engineering and GPU computing. Outside the lab, I compete in tug of war, go trekking and mentor student developers.',
    ],
    strengths: [
      'Python',
      'PyTorch',
      'Artificial intelligence',
      'Machine learning',
      'Agentic AI',
      'LLM systems',
      'FastAPI',
      'GPU computing',
      'Rapid prototyping',
    ],
    skills: [
      [
        'Languages & tools',
        'Python (primary), C, C++, JavaScript, SQL, Git, GitHub, VS Code, Colab, Jupyter, Linux terminal, LaTeX',
      ],
      [
        'AI & machine learning',
        'PyTorch, scikit-learn, NumPy, pandas, Matplotlib, OpenCV, neural networks, CNNs, NLP, TF-IDF, embedding retrieval, out-of-distribution detection, multi-agent design, LLM APIs and prompt engineering',
      ],
      [
        'Applications & data',
        'HTML, CSS, React, Three.js, FastAPI, REST APIs, model integration, backend architecture, structured data processing, preprocessing and feature engineering',
      ],
      [
        'Cloud & networking',
        'Linux, Ubuntu, Google Cloud, VPCs, firewall rules, application and internal load balancers, Cloud Armor, Dataflow and Dataproc',
      ],
      [
        'GPU programming',
        'CUDA C/C++, ROCm, parallel programming, kernel development, vector addition and tiled matrix multiplication',
      ],
      [
        'Robotics & quantum',
        'ROS 2 Jazzy, Gazebo, LiDAR, camera perception, pure pursuit navigation, edge AI, IBM Qiskit, quantum circuits, QAOA and hybrid optimisation',
      ],
      [
        'Currently exploring',
        'High-performance computing, transformer and GPT architectures, small and large language models, autonomous agents, vision, robotics, quantum optimisation, security, big data and distributed systems',
      ],
      [
        'Competitive programming',
        'I solved the first three problems in LeetCode Weekly Contest 501. I practise arrays, strings, hashing, prefix sums, binary search, two pointers, linked lists, trees, graphs and dynamic programming.',
      ],
    ],
    events: [
      {
        name: 'CODEX 2026',
        result: 'First place',
        prize: '₹50,000',
        date: '27–28 Jan 2026',
        host: 'CSE Department, TKM Institute of Technology · Karuvelil, Kollam',
        text: 'Team Synapz built ORBITA, a multi-agent inventory optimisation system, during this 24-hour generative AI hackathon.',
        url: github + '/Orbita-',
        media: [
          photo(
            'codex-2026-award-ceremony',
            'Team Synapz receiving first place at CODEX'
          ),
          photo(
            'codex-2026-certificate',
            'Karthik’s first-place certificate from TKM Institute of Technology',
            'Certificate'
          ),
          photo(
            'codex-2026-workspace',
            'ORBITA dashboard, code and presentation at CODEX'
          ),
        ],
      },
      {
        name: 'Innovate 2.0',
        result: 'First place',
        prize: '₹30,000',
        date: '21–23 Feb 2026',
        host: 'InApp and IEEE Kerala Young Professionals · SCT College of Engineering, Thiruvananthapuram',
        text: 'In 48 hours, Team Synapz built CIVIA / NYAYA-VAANI to make legal analysis easier to inspect by showing risk, ethics and confidence assessments alongside recommendations.',
        media: [
          photo(
            'innovate-2-award-ceremony',
            'Team Synapz receiving the Innovate 2.0 award'
          ),
          photo(
            'innovate-2-certificate',
            'Karthik’s Innovate 2.0 first-place certificate',
            'Certificate'
          ),
          photo(
            'innovate-2-prize-and-certificates',
            'Innovate prize cheque and three team certificates'
          ),
        ],
      },
      {
        name: 'EpochOn 2.0',
        result: 'Runner-up',
        date: '2026',
        host: 'Amrita Vishwa Vidyapeetham · Amritapuri',
        text: 'Team Synapz placed second in the agentic AI hackathon at our home campus.',
        media: [
          photo(
            'epochon-2-award-ceremony',
            'Team Synapz on stage receiving the EpochOn award'
          ),
          photo('epochon-2-auditorium', 'EpochOn auditorium at Amritapuri'),
        ],
      },
      {
        name: 'Startathon 2026',
        result: 'Runner-up',
        prize: '₹60,000',
        date: '2026',
        host: 'SCT College of Engineering · CareStack, CareRevenue and VoiceStack',
        text: 'Team Synapz placed second among 145+ teams with Hawk-Eye, a computer vision platform for spotting construction hazards.',
        media: [
          photo(
            'startathon-2026-award',
            'Team Synapz holding the ₹60,000 Startathon cheque'
          ),
          photo(
            'startathon-2026-winner-poster',
            'Official Startathon runner-up announcement',
            'Poster'
          ),
          photo(
            'startathon-2026-development',
            'Team Synapz developing Hawk-Eye'
          ),
        ],
      },
      {
        name: 'Quantum Hack Day Kochi',
        result: 'Second place',
        date: '1 Nov 2026',
        prize: '₹5,000 announced',
        host: 'Qiskit Fall Fest × QuantumX · TinkerSpace, Kochi · IBM Quantum',
        text: 'We built MinnalQ to explore how QAOA and classical algorithms could help dispatch ambulances and plan emergency routes.',
        media: [
          photo(
            'quantum-hack-day-winners',
            'Official Quantum Hack Day Kochi podium announcement'
          ),
          photo(
            'qiskit-fall-fest-certificate',
            'Karthik’s second-place Qiskit Fall Fest certificate',
            'Certificate'
          ),
          photo(
            'quantum-hack-day-event',
            'Quantum Hack Day session at TinkerSpace'
          ),
        ],
      },
      {
        name: 'Google DeepMind Bangalore Hackathon',
        result: 'Participant',
        date: '2026',
        host: 'Google DeepMind · AI Futures Fund · Bengaluru',
        text: 'I joined developers in Bengaluru to prototype AI applications and explore emerging tools.',
        media: [
          photo(
            'deepmind-hackathon-workspace',
            'Developers working at the Google DeepMind hackathon'
          ),
          photo(
            'deepmind-hackathon-event-poster',
            'Google DeepMind Bangalore Hackathon artwork',
            'Poster'
          ),
        ],
      },
    ],
    otherEvents:
      'I also participated in Moonshot Hackathon, Build with AI Coimbatore (8–9 August) and AI Kavach, a defence-focused AI event, in 2026.',
    groups: [
      {
        title: 'Professional experience',
        items: [
          {
            date: '2026',
            name: 'AI Engineer Intern · Ouantum',
            text: 'Worked on AI engineering and intelligent application development.',
          },
          {
            date: 'Spring 2026',
            name: 'LFX Mentee · Magma Core',
            text: 'Through Linux Foundation Networking, I worked in the Magma open-source community and learned about Linux networking, telecommunications infrastructure and collaborative Git workflows.',
            media: [photo('magma', 'Magma Spring 2026 mentee badge', 'Badge')],
          },
          {
            date: 'Oct 2026',
            name: 'Social Winter of Code',
            text: 'Selected as an open-source contributor for Season 7.',
            media: [
              photo(
                'swoc',
                'Social Winter of Code Season 7 contributor badge',
                'Badge'
              ),
            ],
          },
        ],
      },
      {
        title: 'Mentorship & speaking',
        items: [
          {
            date: '1–3 Oct 2026',
            name: 'Technical mentor · YODHA 2.0',
            text: 'I mentored eight teams at Jyothi Engineering College’s 48-hour national hackathon. We worked through architecture, AI integration, debugging and prototypes. Two teams I mentored took first and second place.',
            media: [
              photo(
                'yodha-2-mentor-recognition',
                'Mentor recognition at YODHA 2.0'
              ),
              photo(
                'yodha-2-group-photo',
                'YODHA participants and mentors at Jyothi Engineering College'
              ),
              photo(
                'yodha-2-mentoring-session',
                'Mentors reviewing a team’s prototype'
              ),
              photo(
                'yodha-2-mentor-memento',
                'Karthik’s engraved YODHA mentor memento'
              ),
            ],
          },
          {
            date: '7 Oct 2026',
            name: 'Mentor invitation · Hackify 3.0',
            text: 'IEDC at Mar Athanasius College of Engineering invited me to mentor at its national hackathon in Kothamangalam.',
          },
          {
            date: '11 Oct 2026',
            name: 'Invited speaker · IEDC CEK',
            text: 'In “From Pixels to Agents: How GPUs Power the AI Revolution”, I compared CPU and GPU architectures and explained how parallel computation accelerates deep learning and AI agents.',
            media: [
              photo(
                'gpu-talk',
                'IEDC College of Engineering Karunagappally poster for From Pixels to Agents',
                'Poster'
              ),
            ],
          },
          {
            date: 'Planning · 2027',
            name: 'Organising committee · DAY ZERO',
            text: 'I’m helping Team Synapz plan a national startup hackathon, from workshops and competition design to industry and sponsorship outreach. The event is in pre-launch planning.',
          },
        ],
      },
      {
        title: 'Certifications & learning',
        items: [
          {
            date: '10 Sep 2026',
            name: 'AMD ROCm Certified Associate',
            text: 'AMD certification covering the foundations of GPU computing with ROCm.',
            media: [
              photo('amd-rocm', 'AMD ROCm Certified Associate badge', 'Badge'),
            ],
          },
          {
            date: 'Aug–Oct 2026',
            name: 'IAIRO SLM++ Bootcamp',
            text: 'Completed the small language models programme from 15 August to 19 September and received the certificate in October.',
          },
          {
            date: 'Jul 2026',
            name: 'Google Cloud Career Launchpad',
            text: 'Selected for hands-on training in cloud networking, load balancing, infrastructure and data engineering.',
          },
        ],
      },
    ],
  },
};
