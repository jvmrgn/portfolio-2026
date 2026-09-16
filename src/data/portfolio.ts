export const profile = {
  name: 'João Magrini',
  whatsapp: 'https://wa.me/5519989424646?text=Ol%C3%A1%20Jo%C3%A3o!%20Encontrei%20seu%20n%C3%BAmero%20pelo%20seu%20site',
  websiteInquiry: 'https://wa.me/5519989424646?text=' + encodeURIComponent('Olá, João! Vi seu portfólio e quero conversar sobre um site ou landing page para meu negócio.'),
  linkedin: 'https://www.linkedin.com/in/joaomagrini/',
  github: 'https://github.com/jvmrgn',
  email: '', // Preencha para exibir o link de e-mail.
};
export type Project = { name: string; slug: string; category: string; year?: number; description: string; detail: string; image: string; technologies: string[]; websiteUrl?: string; featured: boolean; caseStudyUrl?: string; theme: string };
export const projects: Project[] = [
  { name:'AprovAI', slug:'aprovai', category:'EdTech · AI · SaaS', description:'Uma nova forma de aprender. Potencializada por IA.', detail:'Uma plataforma de estudos com inteligência artificial criada para transformar materiais em uma experiência de estudo mais ativa e personalizada. Flashcards, resumos e questões a partir do seu próprio conteúdo.', image:'/projects/aprovai/preview.png', technologies:['AI','Full Stack','SaaS','EdTech'], websiteUrl:'https://aprovai.xyz/', featured:true, theme:'aprovai' },
  { name:'GymPhysics', slug:'gymphysics', category:'HealthTech · AI · SaaS', description:'Inteligência artificial a serviço da sua evolução.', detail:'Uma plataforma de treino e alimentação personalizada que utiliza inteligência artificial para ajudar usuários a organizar e acompanhar sua evolução. Treino, dieta e acompanhamento em uma experiência conectada.', image:'/projects/gymphysics/preview.png', technologies:['Next.js','PostgreSQL','RAG','AI','SaaS'], websiteUrl:'https://gymphysics.fit/', featured:true, theme:'gym' },
  { name:'Brazil Beef Quality', slug:'brazil-beef-quality', category:'Website · Frontend · Agritech', description:'Tecnologia e qualidade, em uma presença digital.', detail:'Landing page institucional desenvolvida para apresentar a Brazil Beef Quality, suas soluções e sua atuação no setor de tecnologia e qualidade da carne.', image:'/projects/brazil-beef-quality/preview.png', technologies:['Website','Frontend','Agritech'], websiteUrl:'https://brazilbeefquality.com/', featured:true, theme:'beef' },
];
export const experiences = [
  {company:'Pareto', product:'TESS AI', role:'AI Engineer', logo:'/logos/pareto.svg', description:'Desenvolvimento de soluções de AI Engineering com foco em agentes inteligentes, automação de processos e integração de LLMs a produtos reais.', highlights:'Criação de agentes de IA e agentic workflows, tool calling, RAG e integrações com APIs e webhooks. Atuação em projetos para empresas como Riachuelo, Reserva e Petz.', technologies:['AI Agents','LLMs','RAG','Tool Calling','APIs','Automation']},
  {company:'Adapta', product:'AI & AUTOMATION', role:'AI Engineer / Automation & Full Stack Developer', logo:'/logos/adapta.png', description:'Construção de agentes de IA, automações e integrações para transformar processos internos e operações de clientes em workflows inteligentes.', highlights:'Integração entre sistemas, automação de processos e desenvolvimento full stack, conectando LLMs às operações do dia a dia.', technologies:['n8n','Node.js','LLMs','Webhooks','REST APIs']},
  {company:'Brazil Beef Quality', product:'TECH & QUALITY', role:'Software Engineer / Full Stack Engineer', logo:'/logos/brazil-beef-quality.png', description:'Desenvolvimento e evolução de um ecossistema de aplicações web, APIs e aplicativos mobile utilizados em processos reais de avaliação, auditoria e gestão de qualidade.', highlights:'APIs REST, sistemas offline e processamento de imagens com OpenCV. Da aplicação React e React Native à infraestrutura na AWS.', technologies:['Node.js','React','React Native','PostgreSQL','AWS','OpenCV']},
];
export const stack = [
 {name:'AI & Automation', symbol:'✳', items:['AI Agents','LLMs','RAG','Tool Calling','Prompt Engineering','OpenAI','Claude','Gemini','n8n','Webhooks']},
 {name:'Backend', symbol:'⌘', items:['Node.js','Python','JavaScript','AdonisJS','Express','REST APIs','Clean Architecture']},
 {name:'Frontend & Mobile', symbol:'⌑', items:['React','Next.js','React Native','Tailwind CSS']},
 {name:'Data & Infrastructure', symbol:'▤', items:['PostgreSQL','MongoDB','Redis','AWS','S3','CloudFront','Docker','Nginx','Cloudflare']},
];
