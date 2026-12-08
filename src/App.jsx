import { useEffect, useRef, useState } from 'react';
const assetUrl = (path) => `${import.meta.env.BASE_URL}assets/${path.split('/').map(encodeURIComponent).join('/')}`;

const profilePic = assetUrl('profile.jpeg');

const shopUiPreview = assetUrl('1.png');
const recyclingUiPreview = assetUrl('2.png');
const fitnessUiPreview = assetUrl('3.png');
const taskUiPreview = assetUrl('4.png');
const cakeUiPreview = assetUrl('5.png');
const alexanderLogoIntro = assetUrl('alexander2.mp4');
const brandLogoIntro = assetUrl('Football.mp4');
const creativeLogoIntro = assetUrl('logointro1.mp4');
const esoft1 = assetUrl('esoft_1.mp4');
const esoftFundraiserVideo = assetUrl('esoft_2.mp4');
const ice = assetUrl('ice.mp4');
const esoftGraduationPhotoOne = assetUrl('esoft_grad1.jpeg');
const esoftGraduationPhotoTwo = assetUrl('esoft_grad2.jpeg');
const backgroundMe = assetUrl('backgroundme.jpeg');
const finalProjectPhotoOne = assetUrl('finalproj.jpeg');
const finalProjectPhotoTwo = assetUrl('finalproj2.jpeg');
const poster1 = assetUrl('poster1.jpg');




const finalDesignGallery = [
  '1 Cover.webp',
  '2 contents.webp',
  '3 info.webp',
  '4 logo.webp',
  '5 typography.webp',
  '6 sizes.webp',
  '7 color.webp',
  '8 letter head.webp',
  '9 business card.webp',
  '10 photography 1.webp',
  '11 photography 2.webp',
  '12 photography 3.webp',
  '13 lets talk.webp',
].map((file) => ({
  src: assetUrl(`FinalOptimized/${file}`),
  title: file.replace(/\.[^/.]+$/, '').replace(/^\d+\s*/, ''),
}))

const photoshopIllustratorWorks = [
  {
    file: 'WhatsApp Image 2026-11-22 at 12.42.48 PM (1).jpeg',
    title: 'ELEGANTE Brand Identity',
    category: 'Logo design',
    alt: 'Gold ELEGANTE emblem and wordmark on a warm ivory background',
  },
  {
    file: 'WhatsApp Image 2026-11-22 at 12.42.27 PM.jpeg',
    title: 'Golden Hour Beadwork',
    category: 'Product visual',
    alt: 'Handmade amber and pearl bracelet arranged with a golden flower',
  },
  {
    file: 'WhatsApp Image 2026-11-22 at 12.42.46 PM.jpeg',
    title: 'Horizon Dawn',
    category: 'Campaign artwork',
    alt: 'Horizon Dawn handmade bracelet campaign in warm golden tones',
  },
  {
    file: 'WhatsApp Image 2026-11-22 at 12.42.46 PM (1).jpeg',
    title: 'Maroon Beadwork',
    category: 'Product visual',
    alt: 'Maroon crystal and pearl bracelet styled with deep red roses',
  },
  {
    file: 'WhatsApp Image 2026-11-22 at 12.42.46 PM (2).jpeg',
    title: 'Maroon Sage',
    category: 'Campaign artwork',
    alt: 'Maroon Sage handmade bracelet promotional design',
  },
  {
    file: 'WhatsApp Image 2026-11-22 at 12.42.47 PM (1).jpeg',
    title: 'Scarlet Beadwork',
    category: 'Product visual',
    alt: 'Scarlet red crystal and pearl bracelet on a soft knitted display',
  },
  {
    file: 'WhatsApp Image 2026-11-22 at 12.42.47 PM (2).jpeg',
    title: 'Scarlet Blossom',
    category: 'Campaign artwork',
    alt: 'Scarlet Blossom bracelet campaign artwork with floral styling',
  },
  {
    file: 'WhatsApp Image 2026-11-22 at 12.42.47 PM.jpeg',
    title: 'Ivy Pearl',
    category: 'Campaign artwork',
    alt: 'Ivy Pearl green crystal bracelet promotional design',
  },
  {
    file: 'WhatsApp Image 2026-11-22 at 12.42.48 PM.jpeg',
    title: 'Ivy Beadwork',
    category: 'Product visual',
    alt: 'Green crystal and pearl handmade bracelet arranged with a white flower',
  },
].map((work) => ({ ...work, src: assetUrl(`elegante/${work.file}`) }))

const creativeDesignProjects = [
  {
    id: 'elegante',
    name: 'ELEGANTE',
    category: 'Handmade jewellery & crafts',
    description: 'A warm, botanical visual direction for a handmade jewellery brand, spanning the identity, product visuals, and campaign artwork.',
    tools: ['Photoshop', 'Illustrator', 'Product campaign'],
    gallery: photoshopIllustratorWorks,
  },
]


const realLifeHighlights = [
  {
    title: 'Higher National Diploma Graduation',
    period: 'Completed in 2024',
    type: 'Academic milestone',
    description: 'Completed my Higher National Diploma and celebrated this important academic milestone at ESOFT. This achievement reflects my commitment to computing, design, development, and continuous professional growth.',
    impact: ['Higher National Diploma completed', 'Graduated in 2024', 'Academic and personal milestone'],
    video: esoft1,
    previewTime: 8.65,
    images: [esoftGraduationPhotoOne, esoftGraduationPhotoTwo],
  },
  {
    title: 'Technology Awareness Fundraiser',
    period: 'Community project',
    type: 'Education and outreach',
    description: 'Planned and participated in a successful technology outreach and fundraising initiative for an urban school, aimed at educating students about the future of technology, digital careers, and opportunities within the ICT industry. Led the technical and audio management aspects of the event, overseeing equipment setup, presentations, and operational support. The fundraiser achieved approximately 80% of the financial target required for the final project.',
    impact: ['Community education', 'Future tech awareness', 'Career guidance for students', 'Fundraiser'],
    previewTime: 13.5,
    video: esoftFundraiserVideo,
  },
  {
    title: 'HND Final Project',
    period: 'Final project showcase',
    type: 'Academic and community project',
    description: 'Completed my HND final project through a practical technology awareness initiative, combining planning, teamwork, event coordination, and public communication. The project focused on sharing knowledge about technology, digital skills, and future ICT career paths with school students while demonstrating how technical education can create real community value.',
    impact: ['HND final project', 'Tech Fluent initiative', 'Team coordination', 'Student awareness'],
    images: [finalProjectPhotoOne, finalProjectPhotoTwo],
    projectUrl: 'https://www.facebook.com/share/p/1LK3T9D2La/',
    linkLabel: 'View All Project Photos',
  },
]

const websiteProjects = [
  {
    title: 'ELEGANTE Bracelet Store',
    type: 'Live e-commerce website',
    description: 'Designed and developed a responsive storefront for handmade jewellery, with searchable collections, sorting and product details, WhatsApp catalog and inquiry links, plus a separate bracelet customizer.',
    features: ['E-commerce', 'Responsive Web', 'Product Discovery', 'WhatsApp Integration', 'Bracelet Customizer'],
    image: photoshopIllustratorWorks[1].src,
    imageAlt: photoshopIllustratorWorks[1].alt,
    url: 'https://elegante-bracelets.pages.dev',
  },
]

const projectGroups = [
  {
    title: 'UI/UX Projects',
    intro: 'Product interfaces, flows, and responsive design systems for web and mobile, focused on usability and visual clarity.',
    accent: 'text-[#7C3AED]',
    projects: [
      {
        title: 'Computer Store Interface',
        type: 'E-commerce UI',
        description: 'Created a dark product browsing experience for laptops and computer hardware with category navigation and product cards.',
        tools: ['UI Design', 'Product Cards', 'Responsive Layout'],
        image: shopUiPreview,
        projectUrl: 'https://www.figma.com/design/YTLIHUSniNZgiQzr8kUm20/HCI---Computer-store-remake-improve-project-009?node-id=0-1&t=zay7J7NTkdAjSKvk-1',
      },
      {
        title: 'Recycling Rewards App',
        type: 'Mobile app UI',
        description: 'Designed a clean mobile experience for waste pickup requests, recycling actions, rewards, and service navigation.',
        tools: ['Mobile UI', 'Service Flow', 'Eco Product'],
        image: recyclingUiPreview,
        projectUrl: 'https://www.figma.com/design/IRTdTzwCWIOPT23xMsUy5a/Waste-Management--Community-?t=mTA17GIABuDsoW6L-1',
      },
      {
        title: 'Fitness Tracking App',
        type: 'Mobile dashboard UI',
        description: 'Designed workout, body weight, calorie, and time-under-tension screens with a bold dark fitness interface.',
        tools: ['Dashboard UI', 'Health App', 'Mobile UX'],
        image: fitnessUiPreview,
        projectUrl: 'https://www.figma.com/design/a6Q4wqLMI0FjiRBg7EU7mD/Fitness-tracking-app-for-HND-project-012?node-id=0-1&t=mTA17GIABuDsoW6L-1',
      },
      {
        title: 'Task Organizer App',
        type: 'Productivity app UI',
        description: 'Created task management screens for planning, progress tracking, date selection, and reminder flows.',
        tools: ['Task Flow', 'Mobile UI', 'UX Design'],
        image: taskUiPreview,
        projectUrl: 'https://www.figma.com/design/eGMQYY1Klk8ZejHqbJENO2/Task-Management-App?node-id=5-672&t=mTA17GIABuDsoW6L-1',
      },
      {
        title: 'Sweet Cake Ordering App',
        type: 'Food ordering UI',
        description: 'Designed a cake ordering app with product browsing, details, pricing, and a bright dessert-focused visual style.',
        tools: ['Food App', 'Product UI', 'Mobile UX'],
        image: cakeUiPreview,
        projectUrl: 'https://www.figma.com/design/RJkKwvLAzYqx1NL3psAhne/HND-HOMATHAGAYU-Wireframe?node-id=0-1&t=mTA17GIABuDsoW6L-1',
      },
    ],
  },
  {
    title: 'Development Projects',
    intro: 'Front-end and full-stack builds applying React, MERN, research, data, and working prototypes.',
    accent: 'text-[#22D3EE]',
    projects: [
      {
        title: 'Predictive Healthcare',
        type: 'Big data analytics',
        description: 'Worked on a healthcare analytics project using predictive ideas to support better data-driven decisions.',
        tools: ['Analytics', 'Research', 'Healthcare'],
      },
      {
        title: 'IoT Weather Monitoring System',
        type: 'Hardware and software',
        description: 'Built a monitoring concept that connects sensor readings with a dashboard-style interface for weather data.',
        tools: ['IoT', 'Sensors', 'Dashboard'],
      },
      {
        title: 'MERN Application Work',
        type: 'Full-stack development',
        description: 'Developed web application features using React and MERN stack concepts for practical software builds.',
        tools: ['MongoDB', 'Express', 'React', 'Node'],
      },
    ],
  },
  {
    title: 'Graphic Design Projects',
    intro: 'The supporting visual layer: identity, posters, motion, and brand systems that sharpen how the web work looks.',
    accent: 'text-[#7C3AED]',
    projects: [
      {
        title: 'Poster Design for Marketing',
        type: 'Social Media Poster',
        description: 'A custom poster layout emphasizing typography, composition, and visual hierarchy for a marketing piece.',
        tools: ['Poster Design', 'Typography', 'Layout', 'Visual Branding'],
        image: poster1,
      },
      {
        title: 'Sports High Dynamic Edit',
        type: 'Sport Clip',
        description: 'A high-energy sports highlight compilation including dynamic pacing, precise beat-matching, advanced color grading, custom transitions, immersive sound design, and animated stat overlays.',
        tools: ['Video Editing', 'Sports', 'Intro'],
        video: brandLogoIntro,
      },
      {
        title: 'Alexander Live Logo Intro',
        type: 'Logo intro video',
        description: 'Animated a logo intro with motion, timing, and visual polish for a branded opening sequence.',
        tools: ['Logo Animation', 'Motion', 'Intro Video'],
        video: alexanderLogoIntro,
      },
      {
        title: 'Creative Logo Motion',
        type: 'Logo intro video',
        description: 'Edited a compact logo motion piece with transitions, pacing, and a clean finishing style.',
        tools: ['Video Editing', 'Brand Motion', 'Intro'],
        video: creativeLogoIntro,
      },
      {
        title: 'Logo Reveal',
        type: 'Logo intro video',
        description: 'A dynamic logo reveal with motion graphics, timing, and visual polish for a branded opening sequence.',
        tools: ['Video Editing', 'Logo Intro', 'Intro', 'YouTube'],
        video: ice,
      },
      {
        title: 'Brand Logo Manual',
        type: 'Brand identity gallery',
        description: 'A full visual identity presentation including cover design, logo work, typography, color system, stationery, business card design, photography, and final contact page.',
        tools: ['Brand Identity', 'Logo Design', 'Typography', 'Print Design'],
        gallery: finalDesignGallery,
      },
    ],
  },
]

const projectStats = [
  { value: '15', label: 'Official Projects Completed', color: 'text-[#7C3AED]' },
  { value: '18', label: 'Published Projects', color: 'text-[#22D3EE]' },
  { value: '11', label: 'Real-Life Highlights', color: 'text-[#7C3AED]' },
]

const creativeTools = [
  {
    name: 'Photoshop',
    maker: 'Adobe · IMAGE EDITING',
    mark: 'Ps',
    color: '#31A8FF',
    glow: 'rgba(49, 168, 255, 0.3)',
    fill: '#071D32',
    side: 'left',
    position: '4%',
    edgeShift: '0rem',
    bestUse: 'Retouch photos, build layered composites, and create polished digital artwork.',
    why: 'Layers, masks, and adjustment tools let you refine details while keeping edits flexible.',
    tip: 'Designer tip: use masks for clean, reversible edits.',
  },
  {
    name: 'After Effects',
    maker: 'Adobe · MOTION GRAPHICS',
    mark: 'Ae',
    color: '#9999FF',
    glow: 'rgba(153, 153, 255, 0.34)',
    fill: '#17163B',
    side: 'right',
    position: '11%',
    edgeShift: '1rem',
    bestUse: 'Animate titles, create motion graphics, and add visual effects to video.',
    why: 'Keyframes and compositing give precise control over how every element moves and layers.',
    tip: 'Designer tip: pre-compose related layers to keep a project tidy.',
  },
  {
    name: 'React',
    maker: 'React · UI LIBRARY',
    mark: 'Re',
    color: '#61DAFB',
    glow: 'rgba(97, 218, 251, 0.3)',
    fill: '#04222E',
    side: 'right',
    position: '22%',
    edgeShift: '0.5rem',
    bestUse: 'Build interactive, component-driven interfaces for modern websites and web apps.',
    why: 'Reusable components and state-driven rendering keep complex interfaces maintainable.',
    tip: 'Dev tip: keep components small and compose them rather than branching deeply.',
  },
  {
    name: 'Figma',
    maker: 'Figma · UI/UX DESIGN',
    mark: 'Fi',
    color: '#F24E1E',
    glow: 'rgba(242, 78, 30, 0.3)',
    fill: '#2A0F08',
    side: 'left',
    position: '30%',
    edgeShift: '0.75rem',
    bestUse: 'Design, prototype, and hand off responsive web and mobile interfaces.',
    why: 'Shared components, auto layout, and live feedback keep design and build aligned.',
    tip: 'Designer tip: name layers and build a small component library early.',
  },
  {
    name: 'Premiere Pro',
    maker: 'Adobe · VIDEO EDITING',
    mark: 'Pr',
    color: '#9999FF',
    glow: 'rgba(153, 153, 255, 0.34)',
    fill: '#17163B',
    side: 'right',
    position: '40%',
    edgeShift: '0rem',
    bestUse: 'Edit video, shape pacing, mix audio, and finish a project for delivery.',
    why: 'A flexible timeline keeps footage, sound, and transitions together through the edit.',
    tip: 'Designer tip: create proxies to make large video projects easier to edit.',
  },
  {
    name: 'Illustrator',
    maker: 'Adobe · VECTOR DESIGN',
    mark: 'Ai',
    color: '#FF9A00',
    glow: 'rgba(255, 154, 0, 0.3)',
    fill: '#2B1600',
    side: 'left',
    position: '48%',
    edgeShift: '1.75rem',
    bestUse: 'Design logos, icons, lettering, and illustrations that need to scale cleanly.',
    why: 'Vector paths stay sharp at any size, from tiny interface icons to large-format graphics.',
    tip: 'Designer tip: use artboards to explore logo variations side by side.',
  },
  {
    name: 'CorelDRAW',
    maker: 'COREL · VECTOR & PRINT',
    mark: 'CD',
    color: '#77C043',
    glow: 'rgba(119, 192, 67, 0.3)',
    fill: '#142311',
    side: 'right',
    position: '58%',
    edgeShift: '1.5rem',
    bestUse: 'Build print-ready logos, posters, signage, and detailed vector illustrations.',
    why: 'Its vector and page-layout tools make it practical for artwork that moves from screen to print.',
    tip: 'Designer tip: confirm bleed and color mode before sending artwork to print.',
  },
  {
    name: 'Node.js',
    maker: 'Node.js · JAVASCRIPT RUNTIME',
    mark: 'JS',
    color: '#5FA04E',
    glow: 'rgba(95, 160, 78, 0.3)',
    fill: '#0E2410',
    side: 'left',
    position: '66%',
    edgeShift: '0rem',
    bestUse: 'Run JavaScript on the server and power the back end of web applications.',
    why: 'One language across front end and back end keeps APIs, tooling, and handoffs consistent.',
    tip: 'Dev tip: keep secrets in environment variables, never in code.',
  },
  {
    name: 'GitHub',
    maker: 'GitHub · VERSION CONTROL',
    mark: 'GH',
    color: '#E6EDF3',
    glow: 'rgba(230, 237, 243, 0.24)',
    fill: '#161B22',
    side: 'left',
    position: '84%',
    edgeShift: '1.25rem',
    bestUse: 'Host repositories, review code, and ship web projects with a clear version history.',
    why: 'Branches, pull requests, and Actions keep collaboration and deployment organized.',
    tip: 'Dev tip: let GitHub Actions build and deploy on every push.',
  },
]

function App() {
  const [openGallery, setOpenGallery] = useState(null)
  const [hoveredCreativeProject, setHoveredCreativeProject] = useState(null)
  const [pinnedCreativeProject, setPinnedCreativeProject] = useState(null)
  const projectVideoRefs = useRef(new Map())
  const highlightVideoRefs = useRef(new Map())
  const isCreativeProjectOpen = (projectId) => hoveredCreativeProject === projectId || pinnedCreativeProject === projectId

  useEffect(() => {
    const players = [
      ...Array.from(projectVideoRefs.current.values()),
      ...Array.from(highlightVideoRefs.current.values()),
    ]
    if (!('IntersectionObserver' in window) || players.length === 0) {
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target
          if (!(video instanceof HTMLVideoElement)) {
            return
          }
          if (entry.isIntersecting) {
            video.play().catch(() => {})
          } else {
            video.pause()
          }
        })
      },
      { threshold: 0.4 },
    )
    players.forEach((player) => observer.observe(player))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="portfolio-site bg-[#070B14] text-white min-h-screen overflow-hidden relative isolate">
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src={backgroundMe}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.18] blur-sm saturate-75 mix-blend-screen [transform:scaleX(-1)]"
          decoding="async"
          loading="lazy"
        />
        <img
          src={backgroundMe}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-contain object-right opacity-[0.34] saturate-90 mix-blend-screen [transform:scaleX(-1)]"
          decoding="async"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#070B14]/58"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(124,58,237,0.24),transparent_34%),radial-gradient(circle_at_78%_28%,rgba(34,211,238,0.18),transparent_32%),linear-gradient(180deg,rgba(7,11,20,0.34),rgba(7,11,20,0.86))]"></div>
      </div>

      <div className="absolute top-0 left-0 z-0 w-96 h-96 bg-[#7C3AED]/20 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 z-0 w-96 h-96 bg-[#22D3EE]/20 blur-[150px] rounded-full"></div>

      <nav className="portfolio-nav sticky top-0 z-50 flex justify-between items-center px-8 md:px-16 py-6 backdrop-blur-xl bg-white/5 border-b border-white/10">
        <a href="#home" className="text-2xl font-bold text-[#7C3AED]">
          SHASHIKA MUNASINGHE
        </a>
        <ul className="hidden md:flex md:gap-4 lg:gap-8 text-sm lg:text-base text-gray-300" aria-label="Primary">
          <li>
            <a href="#home" className="hover:text-[#22D3EE] transition">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-[#22D3EE] transition">
              About
            </a>
          </li>
          <li>
            <a href="#websites" className="hover:text-[#22D3EE] transition">
              Websites
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-[#22D3EE] transition">
              Projects
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-[#22D3EE] transition">
              Skills
            </a>
          </li>
          <li>
            <a href="#creative-work" className="hover:text-[#22D3EE] transition">
              Design Work
            </a>
          </li>
          <li>
            <a href="#real-life" className="hover:text-[#22D3EE] transition">
              Real Life
            </a>
          </li>
        </ul>
        <details className="portfolio-mobile-menu">
          <summary aria-label="Open site navigation">
            <span>Menu</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </summary>
          <ul className="portfolio-mobile-menu-panel" aria-label="Mobile navigation">
            {[
              ['Home', '#home'],
              ['About', '#about'],
              ['Websites', '#websites'],
              ['Projects', '#projects'],
              ['Skills', '#skills'],
              ['Design Work', '#creative-work'],
              ['Real Life', '#real-life'],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={(event) => { event.currentTarget.closest('details').open = false }}>
                  {label}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </details>
      </nav>

      <section id="home" className="portfolio-hero relative z-10 max-w-7xl mx-auto px-8 md:px-16 py-20 flex flex-col lg:flex-row items-center justify-between">
        <div className="portfolio-hero-copy max-w-2xl z-10">
          <p className="text-[#22D3EE] mb-3 text-lg">
            Web design &amp; development
          </p>
          <h1 className="text-4xl md:text-7xl font-bold leading-tight">
            Shashika
            <span className="text-[#7C3AED]"> Munasinghe</span>
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold mt-6 text-[#22D3EE]">
            Web Designer
            <br />
            &amp; Developer
          </h2>
          <p className="mt-4 text-sm md:text-base font-semibold uppercase tracking-[0.22em] text-[#7C3AED]">
            with a graphic design edge
          </p>
          <p className="text-gray-400 mt-6 text-lg leading-relaxed">
            I design and build responsive websites and web apps, from interface design in Figma through to React front ends and deployment. Computing graduate with a graphic designer&apos;s eye for branding, layout, and visual detail.
          </p>
          <div className="portfolio-hero-actions flex flex-wrap gap-4 mt-10">
            <a href="#websites" className="portfolio-primary-button bg-[#7C3AED] hover:bg-[#6D28D9] px-8 py-3 rounded-lg transition">
              View Websites
            </a>
            <a href="#projects" className="border border-[#22D3EE]/50 text-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#070B14] px-8 py-3 rounded-lg transition">
              Explore Projects
            </a>
          </div>
        </div>

        <div className="portfolio-portrait-wrap mt-16 lg:mt-0 z-10">
          <div className="relative">
            <div className="absolute inset-0 bg-[#7C3AED]/30 blur-3xl rounded-full"></div>
            <div className="portfolio-portrait w-[320px] h-[320px] md:w-[420px] md:h-[420px] rounded-full overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl relative">
              <img
                src={profilePic}
                alt="Shashika Munasinghe"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>


      <section id="about" className="portfolio-stats relative z-10 max-w-5xl mx-auto px-8 md:px-16 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projectStats.map((stat) => (
            <div key={stat.label} className="portfolio-stat bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg p-8 text-center">
              <h3 className={`text-4xl font-bold ${stat.color}`}>
                {stat.value}
              </h3>
              <p className="text-gray-400 mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="websites" className="portfolio-websites relative z-10 max-w-7xl mx-auto px-8 md:px-16 pb-24">
        <div className="portfolio-section-heading flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="text-[#22D3EE] mb-3 text-lg">Live web work</p>
            <h2 className="text-4xl md:text-5xl font-bold">Websites</h2>
          </div>
          <p className="text-gray-400 md:max-w-md leading-relaxed">
            End-to-end web experiences I have designed and developed, from the interface in Figma through to the deployed product.
          </p>
        </div>

        <div className="portfolio-website-grid">
          {websiteProjects.map((website) => (
            <article key={website.title} className="portfolio-website-card">
              <a
                href={website.url}
                target="_blank"
                rel="noreferrer"
                className="portfolio-website-preview"
                aria-label={`Visit ${website.title}`}
              >
                <img src={website.image} alt={website.imageAlt} loading="lazy" decoding="async" />
                <span>Live website <span aria-hidden="true">↗</span></span>
              </a>
              <div className="portfolio-website-copy">
                <p className="portfolio-website-type">{website.type}</p>
                <h3>{website.title}</h3>
                <p className="portfolio-website-description">{website.description}</p>
                <div className="portfolio-website-features">
                  {website.features.map((feature) => <span key={feature}>{feature}</span>)}
                </div>
                <a href={website.url} target="_blank" rel="noreferrer" className="portfolio-website-action">
                  Open live website <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside id="creative-toolkit" className="creative-side-bubbles" aria-label="Design and development software bubbles">
        {creativeTools.map((tool) => (
          <details
            key={tool.name}
            className={`creative-bubble-dock creative-bubble-${tool.side}`}
            style={{ top: tool.position, '--edge-shift': tool.edgeShift }}
          >
            <summary
              className="creative-bubble-trigger"
              aria-label={`Show ${tool.name} design tip`}
              style={{ '--app-accent': tool.color, '--app-fill': tool.fill, '--app-glow': tool.glow }}
            >
              <span className="creative-bubble-mark" aria-hidden="true">
                {tool.mark}
              </span>
              <span className="creative-bubble-label">{tool.name}</span>
            </summary>
            <div className="creative-bubble-panel rounded-2xl border border-white/10 bg-[#0B1220]/95 p-5 shadow-[0_18px_48px_rgba(2,6,23,0.6)] backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.12em] text-gray-500">{tool.maker}</p>
              <h3 className="text-lg font-bold mt-1 text-white">{tool.name}</h3>
              <p className="text-sm font-semibold mt-4" style={{ color: tool.color }}>Best use</p>
              <p className="text-sm text-gray-300 mt-1 leading-relaxed">{tool.bestUse}</p>
              <p className="text-sm font-semibold mt-4" style={{ color: tool.color }}>Why it works</p>
              <p className="text-sm text-gray-300 mt-1 leading-relaxed">{tool.why}</p>
              <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs leading-relaxed text-gray-400">{tool.tip}</p>
            </div>
          </details>
        ))}
      </aside>

      <section id="projects" className="portfolio-projects relative z-10 max-w-7xl mx-auto px-8 md:px-16 pb-24">
        <div className="portfolio-section-heading flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-[#22D3EE] mb-3 text-lg">
              Web &amp; product work
            </p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Projects in Web &amp; Product Development
            </h2>
          </div>
          <p className="text-gray-400 md:max-w-md leading-relaxed">
            UI/UX case studies and development builds first, with graphic design as the visual layer behind them.
          </p>
        </div>

        <div className="space-y-16">
          {projectGroups.map((group) => (
            <div key={group.title}>
              <div className="mb-6">
                <h3 className={`text-2xl md:text-3xl font-bold ${group.accent}`}>
                  {group.title}
                </h3>
                <p className="text-gray-400 mt-3 max-w-3xl leading-relaxed">
                  {group.intro}
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {group.projects.map((project) => (
                  <article key={project.title} className="portfolio-project-card bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg overflow-hidden flex flex-col relative">
                    {project.gallery && (
                      <button
                        type="button"
                        onClick={() => setOpenGallery(project)}
                        className="portfolio-project-media grid grid-cols-2 gap-1 h-56 p-2 bg-[#070B14]/80 border-b border-white/10 group relative overflow-hidden z-0"
                        aria-label={`Open ${project.title} gallery`}
                      >
                        {project.gallery.slice(0, 4).map((image) => (
                          <img
                            key={image.src}
                            src={image.src}
                            alt={image.title}
                            loading="lazy"
                            className="block w-full h-full object-cover rounded-sm opacity-90 group-hover:opacity-100 transition"
                          />
                        ))}
                      </button>
                    )}
                    {project.image && (
                      <button
                        type="button"
                        onClick={() => setOpenGallery({ title: project.title, gallery: [{ src: project.image, title: project.title }], single: true })}
                        aria-label={`View ${project.title}`}
                        className="w-full border-b border-white/10 focus:outline-none"
                      >
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          loading="lazy"
                          className="h-44 w-full object-cover object-left-top"
                        />
                      </button>
                    )}
                    {project.video && (
                      <video
                        ref={(element) => {
                          if (element) {
                            projectVideoRefs.current.set(project.title, element)
                          } else {
                            projectVideoRefs.current.delete(project.title)
                          }
                        }}
                        src={project.video}
                        className="h-44 w-full object-cover border-b border-white/10 bg-black"
                        controls
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        onError={(event) => {
                          console.error('Video failed to load:', project.video, event.currentTarget.error)
                          event.currentTarget.style.background = 'linear-gradient(135deg,#1e293b,#0f172a)'
                        }}
                      />
                    )}
                    <div className="portfolio-project-content p-6 flex flex-col flex-1 relative z-10">
                      <p className="text-sm uppercase tracking-[0.18em] text-gray-500 mb-3">
                        {project.type}
                      </p>
                      <h4 className="text-xl font-bold mb-3">
                        {project.title}
                      </h4>
                      <p className="text-gray-400 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-6">
                        {project.tools.map((tool) => (
                          <span key={tool} className="text-sm text-gray-300 border border-white/10 rounded-md px-3 py-1 bg-white/5">
                            {tool}
                          </span>
                        ))}
                      </div>
                      {project.gallery && (
                        <button
                          type="button"
                          onClick={() => setOpenGallery(project)}
                          className="mt-6 inline-flex w-fit border border-[#22D3EE]/50 text-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#070B14] rounded-md px-4 py-2 transition"
                        >
                          Open Full Gallery
                        </button>
                      )}
                      {project.projectUrl && (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-6 inline-flex w-fit border border-[#22D3EE]/50 text-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#070B14] rounded-md px-4 py-2 transition"
                        >
                          {project.linkLabel || 'View Full Project'}
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="skills" className="portfolio-skills relative z-10 max-w-7xl mx-auto px-8 md:px-16 pb-24">
        <div className="portfolio-skills-panel border border-white/10 bg-white/5 rounded-lg p-8 md:p-10">
          <p className="text-[#22D3EE] mb-3 text-lg">Skills</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Web Design, Front-End Development &amp; Visual Craft</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-gray-300">
            {['UI/UX Design', 'Responsive Web Design', 'React Development', 'Front-End Development', 'MERN Stack', 'Figma Prototyping', 'Graphic Design', 'Logo & Brand Identity'].map((skill) => (
              <div key={skill} className="border border-white/10 rounded-md px-4 py-3 bg-[#070B14]/60 flex items-center justify-center">
                <p className="text-sm font-medium text-center">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="creative-work" className="portfolio-section relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-16 pb-24">
        <div className="section-heading-row">
          <div>
            <p className="section-eyebrow">The graphic design layer</p>
            <h2 className="section-title">Photoshop &amp; Illustrator</h2>
            <p className="section-description">Image editing, vector design, and campaign work that feeds the visual side of my web projects.</p>
          </div>
          <p className="section-index"><span>—</span> VISUAL DESIGN</p>
        </div>

        <div className="creative-project-grid">
          {creativeDesignProjects.map((project) => {
            const isExpanded = isCreativeProjectOpen(project.id)
            const togglePinnedProject = () => {
              setPinnedCreativeProject((current) => current === project.id ? null : project.id)
            }

            return (
              <article
                key={project.id}
                className={`creative-project-card${isExpanded ? ' is-expanded' : ''}`}
                onPointerEnter={() => setHoveredCreativeProject(project.id)}
                onPointerLeave={() => setHoveredCreativeProject((current) => current === project.id ? null : current)}
                onFocusCapture={() => setHoveredCreativeProject(project.id)}
                onBlurCapture={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setHoveredCreativeProject(null)
                  }
                }}
              >
                <div className="creative-project-teaser">
                  <button
                    type="button"
                    className="creative-project-stack"
                    onClick={togglePinnedProject}
                    aria-label={`${isExpanded ? 'Keep' : 'Expand'} ${project.name} project`}
                    aria-expanded={isExpanded}
                  >
                    {project.gallery.slice(0, 3).map((work, index) => (
                      <img
                        key={work.file}
                        src={work.src}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className={`creative-project-stack-image creative-project-stack-image-${index + 1}`}
                      />
                    ))}
                    <span className="creative-project-count">{project.gallery.length} pieces</span>
                  </button>

                  <div className="creative-project-summary">
                    <p className="creative-project-overline">Featured brand project</p>
                    <h3>{project.name}</h3>
                    <p className="creative-project-category">{project.category}</p>
                    <p className="creative-project-description">{project.description}</p>
                    <div className="creative-project-tools">
                      {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
                    </div>
                    <button
                      type="button"
                      className="creative-project-action"
                      onClick={togglePinnedProject}
                      aria-expanded={isExpanded}
                    >
                      {pinnedCreativeProject === project.id ? 'Close project' : isExpanded ? 'Keep project open' : 'Explore project'}
                      <span aria-hidden="true">{pinnedCreativeProject === project.id ? '−' : '↗'}</span>
                    </button>
                  </div>
                </div>

                <div className="creative-project-details" aria-hidden={!isExpanded} inert={!isExpanded}>
                  <div className="creative-project-details-heading">
                    <div>
                      <p className="creative-project-overline">Full project</p>
                      <h4>Identity, product visuals &amp; campaigns</h4>
                    </div>
                    <span>{project.gallery.length} selected pieces</span>
                  </div>
                  <div className="creative-project-gallery">
                    {project.gallery.map((work, index) => (
                      <button
                        key={work.file}
                        type="button"
                        className="creative-project-work"
                        onClick={() => setOpenGallery({ title: `${project.name} · ${work.title}`, gallery: project.gallery })}
                        aria-label={`Open ${work.title}, item ${index + 1} of ${project.gallery.length}`}
                      >
                        <span className="creative-project-work-image">
                          <img src={work.src} alt={work.alt} loading="lazy" decoding="async" />
                          <span aria-hidden="true">↗</span>
                        </span>
                        <span className="creative-project-work-caption">
                          <span>{work.category}</span>
                          <strong>{work.title}</strong>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section id="real-life" className="portfolio-real-life relative z-10 max-w-7xl mx-auto px-8 md:px-16 pb-24">
        <div className="portfolio-section-heading flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="text-[#22D3EE] mb-3 text-lg">
              Real-life work
            </p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Academic Growth and Community Impact
            </h2>
          </div>
          <p className="text-gray-400 md:max-w-md leading-relaxed">
            Milestones and outreach projects that show leadership, communication, and the practical side of my technology journey.
          </p>
        </div>

        <div className="space-y-8">
          {realLifeHighlights.map((highlight, index) => (
            <article key={highlight.title} className="portfolio-highlight-card grid lg:grid-cols-[1.1fr_0.9fr] gap-6 items-stretch relative">
              <div className={`portfolio-highlight-media border border-white/10 bg-white/5 rounded-lg overflow-hidden relative z-0 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                {highlight.video ? (
                  <video
                    ref={(element) => {
                      if (element) {
                        highlightVideoRefs.current.set(highlight.title, element)
                      } else {
                        highlightVideoRefs.current.delete(highlight.title)
                      }
                    }}
                    src={highlight.previewTime ? `${highlight.video}#t=${highlight.previewTime}` : highlight.video}
                    className="w-full h-full min-h-[320px] max-h-[520px] object-cover bg-black"
                    controls
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    onError={(event) => {
                      console.error('Highlight video failed to load:', highlight.video, event.currentTarget.error)
                      event.currentTarget.style.background = 'linear-gradient(135deg,#1e293b,#0f172a)'
                    }}
                  />
                ) : (
                  <div className="grid sm:grid-cols-2 gap-3 p-3 h-full min-h-[320px] bg-[#070B14]/70 relative overflow-hidden">
                    {highlight.images.map((image, imageIndex) => (
                      <img
                        key={image}
                        src={image}
                        alt={`${highlight.title} preview ${imageIndex + 1}`}
                        className="h-full min-h-[280px] w-full object-cover rounded-md border border-white/10"
                      />
                    ))}
                  </div>
                )}
              </div>
              <div className="portfolio-highlight-copy border border-white/10 bg-[#0B1220]/80 rounded-lg p-6 md:p-8 flex flex-col justify-between relative z-10">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-gray-500 mb-3">
                    {highlight.type}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold">
                    {highlight.title}
                  </h3>
                  <p className="text-[#22D3EE] mt-2">
                    {highlight.period}
                  </p>
                  <p className="text-gray-400 leading-relaxed mt-5">
                    {highlight.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-6">
                    {highlight.impact.map((item) => (
                      <span key={item} className="text-sm text-gray-300 border border-white/10 rounded-md px-3 py-1 bg-white/5">
                        {item}
                      </span>
                    ))}
                  </div>
                  {highlight.projectUrl && (
                    <a
                      href={highlight.projectUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex w-fit border border-[#22D3EE]/50 text-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#070B14] rounded-md px-4 py-2 transition"
                    >
                      {highlight.linkLabel || 'View Project'}
                    </a>
                  )}
                </div>
                {highlight.images && highlight.video && (
                  <div className="grid grid-cols-2 gap-3 mt-8">
                    {highlight.images.map((image, imageIndex) => (
                      <img
                        key={image}
                        src={image}
                        alt={`${highlight.title} photo ${imageIndex + 1}`}
                        className="h-36 md:h-44 w-full object-cover rounded-md border border-white/10"
                      />
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {openGallery && (
        <div className="portfolio-gallery-overlay fixed inset-0 z-[100] bg-[#02040A]/90 backdrop-blur-xl px-5 py-6 md:px-10 md:py-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <div className="sticky top-0 z-20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#02040A]/90 backdrop-blur-xl border-b border-white/10 pb-5">
              <div>
                <p className="text-[#22D3EE] text-sm uppercase tracking-[0.18em]">
                  Graphic design gallery
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mt-2">
                  {openGallery.title}
                </h2>
                <p className="text-gray-400 mt-2">
                  {openGallery.gallery.length} portfolio images
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpenGallery(null)}
                className="border border-white/20 text-white hover:border-[#22D3EE] hover:text-[#22D3EE] rounded-md px-5 py-2 transition"
              >
                Close Gallery
              </button>
            </div>

            <div className={`${openGallery.single ? 'grid grid-cols-1' : 'grid sm:grid-cols-2 lg:grid-cols-3'} gap-5 pt-8`}>
              {openGallery.gallery.map((image) => (
                <figure key={image.src} className="bg-white/5 border border-white/10 rounded-lg overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.title}
                    loading="lazy"
                    className={openGallery.single ? 'w-full h-[calc(100vh-240px)] object-contain bg-[#070B14]' : 'w-full h-auto bg-[#070B14]'}
                  />
                  <figcaption className="px-4 py-3 text-sm text-gray-300">
                    {image.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      )}

      <footer className="portfolio-footer relative z-10 border-t border-white/10 bg-gradient-to-b from-transparent to-[#0a0e17]/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-8 md:px-16 py-12 md:py-16">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Connect with me</h3>
              <p className="text-gray-400 text-sm">Follow my work and connect on social media</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              <a
                href="https://www.facebook.com/share/1BPkJpbDiK/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-lg bg-white/10 border border-white/20 text-white hover:bg-[#7C3AED] hover:border-[#7C3AED] transition-all duration-300 hover:shadow-[0_0_20px_rgba(124,58,237,0.3)]"
                aria-label="Visit Facebook profile"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/shashi_.munasinghe?igsh=NDR6cDd6OTVkZWdo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-lg bg-white/10 border border-white/20 text-white hover:bg-[#22D3EE] hover:border-[#22D3EE] transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                aria-label="Visit Instagram profile"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.117.6c-.798.268-1.59.77-2.207 1.386-.616.617-1.118 1.409-1.386 2.207-.267.788-.468 1.658-.528 2.936C.008 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.528 2.936.268.798.77 1.591 1.386 2.207.617.617 1.409 1.119 2.207 1.387.788.267 1.659.468 2.936.528C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.261 2.936-.528.798-.268 1.591-.77 2.207-1.387.617-.617 1.119-1.409 1.387-2.207.267-.788.468-1.659.528-2.936.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.261-2.148-.528-2.936-.268-.798-.77-1.591-1.387-2.207a5.971 5.971 0 00-2.207-1.386c-.788-.267-1.659-.468-2.936-.528C15.667.015 15.26 0 12 0zm0 2.16c3.203 0 3.585.009 4.849.07 1.171.054 1.805.244 2.227.408.56.217.96.477 1.382.896.419.42.679.822.896 1.381.164.422.354 1.057.408 2.227.061 1.264.07 1.646.07 4.849s-.009 3.585-.07 4.849c-.054 1.171-.244 1.805-.408 2.227-.217.56-.477.96-.896 1.382-.42.419-.822.679-1.381.896-.422.164-1.057.354-2.227.408-1.264.061-1.646.07-4.849.07s-3.585-.009-4.849-.07c-1.171-.054-1.805-.244-2.227-.408-.56-.217-.96-.477-1.382-.896-.419-.42-.679-.822-.896-1.381-.164-.422-.354-1.057-.408-2.227-.061-1.264-.07-1.646-.07-4.849s.009-3.585.07-4.849c.054-1.171.244-1.805.408-2.227.217-.56.477-.96.896-1.382.42-.419.822-.679 1.381-.896.422-.164 1.057-.354 2.227-.408 1.264-.061 1.646-.07 4.849-.07zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.322a1.44 1.44 0 110-2.881 1.44 1.44 0 010 2.881z"/>
                </svg>
              </a>
              <a
                href="https://wa.me/94712805380"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-lg border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-3 text-white transition-all duration-300 hover:border-[#25D366] hover:bg-[#25D366]/20 hover:shadow-[0_0_20px_rgba(37,211,102,0.25)]"
                aria-label="Message me on WhatsApp at 0712805380"
              >
                <svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.48 0 .12 5.35.12 11.94c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.9 11.9 0 005.79 1.48h.01c6.58 0 11.94-5.35 11.94-11.94 0-3.19-1.24-6.19-3.48-8.42zM12.06 21.8a9.9 9.9 0 01-5.04-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.87 9.87 0 01-1.52-5.25c0-5.46 4.45-9.9 9.91-9.9 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 012.9 7c0 5.46-4.45 9.9-9.91 9.9zm5.43-7.42c-.3-.15-1.77-.88-2.04-.98-.27-.1-.47-.15-.67.15s-.77.98-.94 1.18-.35.22-.65.07a8.16 8.16 0 01-2.4-1.48 9.02 9.02 0 01-1.66-2.06c-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.5 1.69.64.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
                </svg>
                <span className="text-sm font-medium">0712805380</span>
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; 2026 Shashika Munasinghe.</p>
            <p>Designed and built with passion</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
