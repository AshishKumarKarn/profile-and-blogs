// All copy that describes Ashish's work lives here, so pages stay presentational.
export const LINKS = {
  email: 'ashish.karn@outlook.com',
  linkedin: 'https://www.linkedin.com/in/ashish-karn-2626b034/',
  github: 'https://github.com/AshishKumarKarn',
  facebook: 'https://www.facebook.com/imanstupid/',
  instagram: 'https://www.instagram.com/karnashish/',
  twitter: 'https://twitter.com/ashishkumarkarn',
  leetcode: 'https://leetcode.com/u/karnashish/',
  hackerearth: 'https://www.hackerearth.com/@ashishkumkarn',
  techgig: 'https://www.techgig.com/ashishkarn4',
};

// Oldest first.
export const CAREER = [
  {
    short: 'TCS', company: 'Tata Consultancy Services', role: 'System Engineer',
    years: '2014 – 2018',
    story: 'I was a full-stack developer on the billing and invoicing system of a large Indian telecom company. I built the web screens as well as the SOAP and REST services behind them, on EJB 3 and IBM WebSphere. When GST came in, I worked on the new modules needed for it.',
  },
  {
    short: 'Cognizant', company: 'Cognizant', role: 'Project Associate',
    years: '2018 – 2019',
    story: 'I was on a project for Credit Suisse, building document and trading modules. The work covered both the web screens and the Java services behind them, and we were moving parts of an older system to Spring Boot.',
  },
  {
    short: 'Hitachi Vantara', company: 'Hitachi Vantara', role: 'Senior Consultant, Full Stack Java',
    years: '2019 – 2021',
    story: 'I built Angular and React front ends with Spring Boot APIs for internal business platforms. A large part of the job was moving old Servlet and JSP applications to that stack. I also added unit and integration tests to the CI builds.',
  },
  {
    short: 'JPMorgan', company: 'JPMorgan Chase & Co.', role: 'Associate, Software Developer',
    years: '2021 – 2022',
    story: 'I worked on regulatory trade reporting using Kafka and Spring Boot. The main challenge was market open, when volumes went from about 5,000 trades to over a million in a cycle. I also worked on the Jenkins and Docker release pipeline.',
  },
  {
    short: 'BNY Mellon', company: 'BNY Mellon', role: 'Senior Associate, Lead Developer',
    years: '2022 – 2023',
    story: 'I led a development team building banking applications in Angular 13, Java 17 and Spring Boot. I designed the REST APIs, reviewed code and helped new engineers get started. We kept test coverage above 90%.',
  },
  {
    short: 'Edelman', company: 'Edelman Financial Engines', role: 'Staff Software Engineer',
    years: '2023 – now',
    story: 'I design the login and access systems here, including single sign-on and integrations with partners. Most of it runs on AWS Lambda, DynamoDB and API Gateway. I also review designs from other squads and have been moving older services to Java 17 and Spring Boot 3.',
  },
];

export const SKILLS = [
  { group: 'Languages', keys: ['Java', 'TypeScript', 'JavaScript', 'SQL', 'Bash'] },
  { group: 'Backend', keys: ['Spring Boot', 'Kafka', 'gRPC', 'REST', 'Hibernate'] },
  { group: 'Identity', keys: ['OAuth 2.0', 'OpenID', 'SAML', 'JWT', 'mTLS'] },
  { group: 'Cloud', keys: ['AWS', 'Lambda', 'Docker', 'Kubernetes', 'Jenkins'] },
  { group: 'Frontend', keys: ['React', 'Angular', 'RxJS', 'NgRx', 'CSS'] },
  { group: 'Data & AI', keys: ['PostgreSQL', 'DynamoDB', 'Redis', 'RAG', 'MCP'] },
];
