import React from 'react';
import { Link } from 'react-router-dom';
import Scene3D from '../Scene3D/Scene3D';
import Clip from '../Clip/Clip';
import Tilt from '../Tilt/Tilt';
import CareerStack from '../CareerStack/CareerStack';
import SkillKeyboard from '../SkillKeyboard/SkillKeyboard';
import devClip from '../../static/clips/dev.mp4';
import devPoster from '../../static/clips/dev.jpg';
import tradesClip from '../../static/clips/trades.mp4';
import tradesPoster from '../../static/clips/trades.jpg';
import loginClip from '../../static/clips/login.mp4';
import loginPoster from '../../static/clips/login.jpg';
import agentsClip from '../../static/clips/agents.mp4';
import agentsPoster from '../../static/clips/agents.jpg';
import ragPhoto from '../../static/web/dark_spec.jpg';
import weatherPhoto from '../../static/web/cloud_violet.jpg';
import wikiPhoto from '../../static/web/white_AI.jpg';
import './Home.css';

const WORK = [
  {
    title: 'Trade reporting at JPMorgan', clip: tradesClip, poster: tradesPoster,
    label: 'Cartoon: the developer rings a market-open bell and trades pour onto three conveyor belts',
    text: 'I worked on the pipelines that report trades to regulators. Off-market trades build up before the open, so when the market opened we would go from around 5,000 trades in a cycle to more than a million. We ran it on Kafka and Spring Boot and scaled the consumers to clear the backlog within the SLA.',
  },
  {
    title: 'Login and identity at Edelman', clip: loginClip, poster: loginPoster,
    label: 'Cartoon: small characters walk through a sign-in gate and come out carrying a JWT badge',
    text: 'This is my current work. I design the single sign-on and partner login flows, using OAuth 2.0, SAML 2.0 and JWT. Tokens are issued and validated by AWS Lambda functions backed by DynamoDB, for about 50,000 users a day.',
  },
  {
    title: 'AI agents in our development work', clip: agentsClip, poster: agentsPoster,
    label: 'Cartoon: a robot writes a pull request and the developer inspects it and stamps it approved',
    text: 'Our organization provides internal MCP servers that connect Claude to Jira, Confluence, GitLab and the build and code quality tools. When an engineer picks up a ticket, they can open a session, pull in the ticket and its documentation, and work on the change in the right repository. They review the result themselves before raising a merge request. A second engineer then reviews it with the help of an agent, and some changes also get a manual review so that business cases are not missed.',
    more: 'We are also building a shared context layer across our repositories, so that a new agent session starts with an accurate picture of how our services fit together.',
  },
];

const PROJECTS = [
  { name: 'PDF RAG Assistant', photo: ragPhoto, text: 'Answers questions about PDFs you give it. It runs locally with Ollama, so the documents stay on your machine. The backend is Java and Spring.' },
  { name: 'Location Weather Tool', photo: weatherPhoto, text: 'A small MCP server that gives an AI agent access to a weather API. It covers the tool schema, request validation and error handling.' },
  { name: 'LLM Wiki', photo: wikiPhoto, text: 'A reference codebase I keep for myself, covering LLM basics, agents and RAG.' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-scene"><Scene3D /></div>
        <div className="wrap hero-text">
          <h1>Ashish Karn</h1>
          <p className="hero-role">Staff Software Engineer, Java backend and identity</p>
          <p>I have spent 12 years building software, much of it for banks and financial firms. I currently work on login and access systems at Edelman Financial Engines in Bengaluru.</p>
          <div className="actions">
            <a className="btn" href="#work">View my work</a>
            <Link className="btn ghost" to="/contact">Contact me</Link>
          </div>
        </div>
      </section>

      <section className="wrap section two">
        <Clip src={devClip} poster={devPoster} label="Cartoon: a developer in a red cape codes at night until the tests pass" />
        <div>
          <h2>About me</h2>
          <p>I started at TCS in 2014 as a full-stack developer, working on billing software for a telecom client. I stayed full-stack in the roles that followed, mostly with Angular or React on the front and Spring Boot behind it.</p>
          <p>Over time I moved towards the backend, first Kafka pipelines and then authentication. These days I do a lot of design and review work, but I still write code, including some React when a feature needs it.</p>
          <div className="actions"><Link className="btn" to="/profile">More about me</Link></div>
        </div>
      </section>

      <section id="work" className="wrap section">
        <div className="section-head"><h2>Selected work</h2></div>
        {WORK.map((w) => (
          <article className="work two" key={w.title}>
            <div className="work-clip"><Clip src={w.clip} poster={w.poster} label={w.label} /></div>
            <div><h3>{w.title}</h3><p>{w.text}</p>{w.more && <p>{w.more}</p>}</div>
          </article>
        ))}
      </section>

      <section className="wrap section">
        <div className="section-head"><h2>Experience</h2><p>Select a company to read what I did there.</p></div>
        <CareerStack />
      </section>

      <section className="wrap section">
        <div className="section-head"><h2>Skills</h2></div>
        <SkillKeyboard />
      </section>

      <section className="wrap section projects-section">
        <div className="section-head"><h2>Personal projects</h2></div>
        <div className="projects">
          {PROJECTS.map((p) => (
            <Tilt key={p.name} max={5}>
              <article className="project">
                <img src={p.photo} alt="" loading="lazy" />
                <div><h3>{p.name}</h3><p>{p.text}</p></div>
              </article>
            </Tilt>
          ))}
        </div>
      </section>
    </>
  );
}
