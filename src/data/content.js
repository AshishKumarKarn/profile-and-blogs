// All copy that describes Ashish's work lives here, so pages stay presentational.
export const CONTENT_URL =
  'https://raw.githubusercontent.com/AshishKumarKarn/json-contents-for-projects/master/portfolio.json';

export const LINKS = {
  email: 'ashish.karn@outlook.com',
  linkedin: 'https://www.linkedin.com/in/ashish-karn-2626b034/',
  github: 'https://github.com/AshishKumarKarn',
  facebook: 'https://www.facebook.com/imanstupid/',
  instagram: 'https://www.instagram.com/karnashish/',
  twitter: 'https://twitter.com/ashishkumarkarn',
  hackerearth: 'https://www.hackerearth.com/@ashishkumkarn',
  techgig: 'https://www.techgig.com/ashishkarn4',
};

// Oldest first. `jsonKey` points at the longer story in portfolio.json;
// `story` is shown until that loads, or if it can't be reached.
export const CAREER = [
  {
    short: 'TCS', company: 'Tata Consultancy Services', role: 'System Engineer',
    years: '2014 – 2018', color: 'sky', jsonKey: 'careerPath1',
    story: 'Built and maintained billing and invoicing modules for a major Indian telecom client, from web screens to SOAP and REST services on EJB 3 and IBM WebSphere.',
  },
  {
    short: 'Cognizant', company: 'Cognizant', role: 'Project Associate',
    years: '2018 – 2019', color: 'cream', jsonKey: 'careerPath2',
    story: 'Delivered full-stack enterprise modules for Credit Suisse, from web UI screens to Java and EJB services, under strict architecture and compliance standards.',
  },
  {
    short: 'Hitachi Vantara', company: 'Hitachi Vantara', role: 'Senior Consultant, Full Stack Java',
    years: '2019 – 2021', color: 'mint', jsonKey: 'careerPath3',
    story: 'Led migration of legacy Servlet and JSP applications to Spring Boot with Angular and React, and built single-page front ends used across global operations.',
  },
  {
    short: 'JPMorgan', company: 'JPMorgan Chase & Co.', role: 'Associate, Software Developer',
    years: '2021 – 2022', color: 'gold', jsonKey: 'careerPath4',
    story: 'Engineered regulatory trade reporting pipelines on Apache Kafka and Spring Boot that absorbed market-open bursts of more than a million trades per cycle.',
  },
  {
    short: 'BNY Mellon', company: 'BNY Mellon', role: 'Senior Associate, Lead Developer',
    years: '2022 – 2023', color: 'sky', jsonKey: 'careerPath5',
    story: 'Led a cross-functional pod delivering full-stack banking applications with Angular 13 over Java 17 and Spring Boot, sustaining 90%+ code coverage.',
  },
  {
    short: 'Edelman', company: 'Edelman Financial Engines', role: 'Staff Software Engineer',
    years: '2023 – now', color: 'coral', jsonKey: 'careerPath6',
    story: 'Architect authentication and authorization platforms for a distributed financial-services ecosystem, with SSO and federated identity on OAuth 2.0, SAML 2.0 and JWT.',
  },
];

export const SKILLS = [
  { group: 'Languages', color: 'cream', keys: ['Java', 'TypeScript', 'JavaScript', 'SQL', 'Bash'] },
  { group: 'Backend', color: 'mint', keys: ['Spring Boot', 'Kafka', 'gRPC', 'REST', 'Hibernate'] },
  { group: 'Identity', color: 'coral', keys: ['OAuth 2.0', 'OpenID', 'SAML', 'JWT', 'mTLS'] },
  { group: 'Cloud', color: 'sky', keys: ['AWS', 'Lambda', 'Docker', 'Kubernetes', 'Jenkins'] },
  { group: 'Frontend', color: 'gold', keys: ['React', 'Angular', 'RxJS', 'NgRx', 'CSS'] },
  { group: 'Data & AI', color: 'cream', keys: ['PostgreSQL', 'DynamoDB', 'Redis', 'RAG', 'MCP'] },
];
