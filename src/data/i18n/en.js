import pt from './pt'

const serviceText = {
  'landing-pages': { title: 'Presentation pages', description: 'Pages designed to showcase a service, product, or initiative with organized content and clear navigation.' },
  'business-websites': { title: 'Business websites', description: 'Websites to present a company, its services, and contact details.' },
  portfolios: { title: 'Professional portfolios', description: 'Portfolios for professionals looking to showcase their work and experience.' },
  responsive: { title: 'Digital platforms', description: 'For those with a ready-made course who want to streamline everything onto a single platform—this could be exactly what you’re looking for!' },
  api: { title: 'Business platforms', description: 'If you want to better manage your business and track cash flow more efficiently, you’ve come to the right place.' },
  firebase: { title: 'Everything your way', description: 'You share your idea with me, and I bring it to life.' },
}
const workflowText = {
  jira: { title: 'Jira', description: 'Organise work into sprints.' },
  task: { title: 'Task', description: 'Define the scope and acceptance criteria.' },
  branch: { title: 'Feature Branch', description: 'Isolate each change in a branch.' },
  development: { title: 'Development', description: 'Implement and validate the interface.' },
  review: { title: 'Code Review', description: 'Review the code and its behaviour.' },
  pr: { title: 'Pull Request', description: 'Present the change for integration.' },
  merge: { title: 'Merge', description: 'Integrate approved changes into develop.' },
  deploy: { title: 'Deploy', description: 'Publish only a version approved for production.' },
}
const processText = {
  conversation: { title: 'Conversation', description: 'We discuss your idea, audience and project needs.' },
  planning: { title: 'Planning', description: 'We define the scope, content and stages before development begins.' },
  development: { title: 'Development', description: 'I develop the interface and we agree on adjustments as the work progresses.' },
  delivery: { title: 'Delivery', description: 'We review the website and organise delivery according to our agreement.' },
}
const projectText = {
  'saas-platform': {
    category: 'Technical project',
    summary: 'SaaS platform in progress.',
    description: 'Project in progress: an innovative platform with everything in one place.',
  },
  'medida-vibrante': {
    category: 'Real client project', clientType: 'Client', summary: 'Website for an air conditioning company.',
    description: 'Medida Vibrante website with a form, gallery, reviews and a section dedicated to service areas. The interface offers light and dark themes.',
    features: ['Form with NIF (tax identification number) and phone validation.', 'Gallery and reviews.', 'Light and dark themes.', 'Service areas section.'],
  },
  'studio-cedro': {
    category: 'Real client project', clientType: 'Client', summary: 'Professional woodworking website.',
    description: 'Professional website developed for Studio Cedro Marcenaria using React and Vite.',
  },
  potencializa: {
    category: 'Real client project', clientType: 'Client',
    summary: 'A platform for bringing video and social media content together.',
    description: 'A modern platform that centralizes and presents YouTube and Instagram content in one place, with automatic updates for videos and Reels. Developed to make content easier to share, strengthen digital presence, and provide visitors with a simple, intuitive experience.',
  },
  'github-finder': { category: 'Technical project', description: 'Provisional overview. Project details are being prepared.' },
}
const saasScreenshotAlts = ['SaaS platform page', 'SaaS platform interface', 'SaaS platform features']
const stackTitles = { core: 'Core Front-End', web: 'React / Web', tools: 'Tools / Workflow', other: 'Other technologies I have worked with' }

export default {
  common: { language: 'Language', pageTitle: 'Lucas | Portfolio', live: 'Visit website', repository: 'View code', caseStudy: 'View case study', technologies: 'Project technologies' },
  intro: { label: 'Before we continue...', title: 'What brings you here?', recruiter: 'I am recruiting', client: 'I need a developer' },
  visitor: { label: 'Change experience', recruiter: 'Switch to recruiter mode', client: 'Switch to client mode', reset: 'Choose again' },
  marquee: { label: 'Areas and technologies' },
  preview: { placeholder: 'Project image', label: 'Project images', open: 'Open preview', close: 'Close preview', previous: 'Previous image', next: 'Next image' },
  caseStudy: {
    label: 'Case study', navigation: 'Project navigation', back: 'Back to portfolio',
    notFound: 'Project not found', notFoundDescription: 'We could not find a project at this address. Return to the portfolio to explore the available projects.',
    overview: 'Overview', problem: 'Problem', solution: 'Solution', role: 'My Role',
    features: 'Features', technologies: 'Technologies', challenges: 'Challenges',
    result: 'Result', plannedScope: 'Planned Scope', images: 'Project images', links: 'Project Links',
  },
  contact: { label: 'Contact channels', email: 'Email', linkedin: 'LinkedIn', whatsapp: 'WhatsApp', github: 'GitHub', form: 'External form', pending: 'Contact channels are not available yet.' },
  reviews: {
    entry: "I'm here to leave a review",
    title: 'Review my work',
    name: 'Name',
    comment: 'Comment',
    rating: 'Rating',
    stars: ['1 star', '2 stars', '3 stars', '4 stars', '5 stars'],
    outOfFive: rating => `${rating} out of 5 stars`,
    submit: 'Submit review',
    thankYou: 'Thank you very much',
    thankYouDetail: 'for your time',
    submitting: 'Submitting review...',
    loading: 'Loading reviews...',
    noReviews: 'No reviews yet.',
    submitError: 'Unable to submit your review.',
    configurationError: 'Review submissions are not configured yet.',
    loadError: 'Unable to load reviews.',
    nameError: 'Enter a name of up to 100 characters.',
    commentError: 'Enter a comment of up to 1,000 characters.',
    ratingError: 'Select a rating from 1 to 5 stars.',
    more: 'View more reviews',
    less: 'View less',
    retry: 'Try again',
  },
  form: {
    title: 'Prepare your message', description: 'All fields are required. Your details are not sent or saved by this website.',
    unavailable: 'The recipient email has not been configured yet. You can fill in and validate your message, but opening an email to Lucas is not available yet.',
    mailtoHint: 'Your message will be prepared in your email app. You will need to review and send it there; this website does not confirm delivery.',
    name: 'Name', email: 'Email', subject: 'Subject', message: 'Message', submit: 'Prepare message', contactQuestion: 'How would you like to contact me?', closeChoice: 'Close contact options',
    whatsappDefault: "Hi Lucas, It's a pleasure to speak with you, I'd like to learn more about your expertise in the tech field.",
    errors: { required: 'Please fill in this field.', email: 'Please enter a valid email.', tooLong: 'The text exceeds the limit for this field.' },
    invalid: 'Review the indicated fields. Your message has been kept.',
    prepared: 'We requested that your email app open. Review and send your message there. No delivery has been confirmed by this website.',
  },
  recruiterContent: {
    mode: 'Recruiter experience',
    hero: { introduction: 'Modern interfaces. Responsive experiences.', projects: 'View projects', resume: 'View Resume' },
    about: {
      label: '01 / About', title: 'Interfaces with purpose.',
      description: "I’m Lucas Souza, a freelance front-end developer based in Portugal. I enjoy transforming ideas and business needs into digital products that make sense for both the users and the people behind them. I’ve had the opportunity to work on real-world client projects, handling requirements, decisions, and adjustments that go beyond simply writing code. I value well-thought-out solutions, attention to detail, and—above all—understanding the problem before I start building.",
    },
    experience: {
      label: '02 / Experience', title: 'Real projects. Independent work.', role: 'Freelance Front-End Developer',
      description: 'Developing web interfaces for clients, with attention to content presentation and adaptation to different screens.',
      projectsLabel: 'Client projects', visit: 'Visit website',
    },
    projects: { label: '03 / Selected projects', title: 'Selected Projects', live: 'View project', repository: 'View code' },
    stack: { label: '04 / Technologies', title: 'Tech Stack' },
    workflow: {
      label: '05 / Process', title: 'How I develop',
      description: 'This portfolio follows a workflow of Jira tasks and feature branches, with validation before integration. Publishing is a separate step, reserved for approved versions.',
    },
    resume: {
      label: '06 / Résumé', title: 'My experience, in one document.',
      description: '',
      pending: 'Résumé in preparation. Viewing and downloading will be available when the document is added.',
      view: 'View Resume', download: 'Download CV',
    },
    contact: {
      label: '07 / Contact', title: 'Let’s talk.',
      description: 'Would you like to discuss my profile for a Front-End Developer role?',
      email: 'Email', linkedin: 'LinkedIn', pending: 'Professional contact details coming soon.',
    },
  },
  clientContent: {
    hero: { label: 'Websites for businesses and professionals', titleLines: ['I build', 'digital', 'experiences.'], description: 'Modern websites for businesses that want to stand out.', work: 'View my work', quote: 'Request a quote' },
    services: { label: 'Services', title: 'What I can create for you.' },
    projects: { label: '02 / Work', title: 'Client projects.', live: 'Visit website', repository: 'View code' },
    process: { label: '03 / Process', title: 'How we work together.' },
    stack: { label: '04 / Technology', title: 'The foundation of every experience.', description: 'Technologies for developing interfaces and integrating the features your project needs.' },
    about: {
      label: '05 / About', title: 'I turn ideas into digital experiences.',
      description: 'I’m Lucas Souza, a freelance front-end developer based in Portugal. I help companies and professionals turn their ideas into a digital presence that truly represents their business. My work begins by understanding what each project needs to communicate and achieve, allowing me to build a solution that enhances the brand, builds trust, and facilitates connections with new clients.',
      detail: 'I work with React and JavaScript and have experience with real client projects.',
    },
    contact: {
      label: '06 / Contact', title: 'Have a project?', description: 'Let’s talk about your idea and what you need to build.',
      quote: 'Request a quote', pending: 'Channels for requesting a quote will be available soon.',
      whatsapp: 'WhatsApp', email: 'Email', linkedin: 'LinkedIn', form: 'Form',
    },
  },
  services: pt.services.map(item => ({ ...item, ...serviceText[item.id] })),
  workflow: pt.workflow.map(item => ({ ...item, ...workflowText[item.id] })),
  clientProcess: pt.clientProcess.map(item => ({ ...item, ...processText[item.id] })),
  techStack: pt.techStack.map(item => ({ ...item, title: stackTitles[item.id] })),
  projects: pt.projects.map(item => ({
    ...item,
    ...projectText[item.slug],
    ...(item.slug === 'saas-platform' ? {
      screenshots: item.screenshots.map((image, index) => ({ ...image, alt: saasScreenshotAlts[index] })),
    } : {}),
  })),
}
