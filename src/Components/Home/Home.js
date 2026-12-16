import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Scene3D from '../Scene3D/Scene3D';
import Clip from '../Clip/Clip';
import Tilt from '../Tilt/Tilt';
import CareerStack from '../CareerStack/CareerStack';
import SkillKeyboard from '../SkillKeyboard/SkillKeyboard';
import { CONTENT_URL } from '../../data/content';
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
    title: 'A million trades before the coffee cools', clip: tradesClip, poster: tradesPoster, edge: 'var(--mint-d)',
    label: 'Cartoon: the developer rings a market-open bell and trades pour onto three conveyor belts',
    text: 'At JPMorgan I worked on regulatory trade reporting. When the market opened, volume jumped from about 5,000 trades to over 1,000,000 per cycle. Kafka took the burst, and consumers scaled out to drain it on time.',
  },
  {
    title: 'Sign in once, go anywhere', clip: loginClip, poster: loginPoster, edge: 'var(--gold-d)',
    label: 'Cartoon: small characters walk through a sign-in gate and come out carrying a JWT badge',
    text: 'At Edelman Financial Engines I design the identity platform: single sign-on and federated login with OAuth 2.0, SAML 2.0 and JWT. Around 50,000 people come through it every day, on serverless AWS.',
  },
  {
    title: 'The robots draft. I decide.', clip: agentsClip, poster: agentsPoster, edge: 'var(--coral-d)',
    label: 'Cartoon: a robot writes a pull request and the developer inspects it and stamps it approved',
    text: 'I run AI agents on ticket triage and routine fixes. They propose changes; an engineer reviews, tests and approves every one. Nothing merges without full test coverage.',
  },
];

const PROJECTS = [
  { name: 'PDF RAG Assistant', photo: ragPhoto, color: 'mint', text: 'Ask questions of your own PDFs without sending them anywhere. Local models through Ollama, embedding search, and a Java and Spring layer running the show.' },
  { name: 'Location Weather Tool', photo: weatherPhoto, color: 'coral', text: 'An MCP server that lets an AI agent check the weather, with careful tool schemas, request validation and structured errors.' },
  { name: 'LLM Wiki', photo: wikiPhoto, color: 'gold', text: 'My personal reference codebase for how language models, agents and retrieval fit together.' },
];

export default function Home() {
  const [stories, setStories] = useState(null);

  useEffect(() => {
    let gone = false;
    fetch(CONTENT_URL)
      .then((r) => r.json())
      .then((data) => { if (!gone) setStories(data); })
      .catch(() => {}); // the built-in career stories stay in place
    return () => { gone = true; };
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-scene"><Scene3D /></div>
        <div className="wrap hero-text">
          <h1>I build systems that stay up at market open.</h1>
          <p>I’m Ashish Karn, a Staff Software Engineer with 12+ years across banking and wealth platforms: distributed backends, identity, and the screens on top.</p>
          <div className="actions">
            <a className="btn" href="#work">See the work</a>
            <Link className="btn ghost" to="/contact">Get in touch</Link>
          </div>
        </div>
      </section>

      <section className="wrap section two">
        <Clip src={devClip} poster={devPoster} label="Cartoon: a developer in a red cape codes at night until the tests pass" />
        <div>
          <h2>Full-stack first, then all the way down</h2>
          <p>I started out shipping Angular and React front ends on Java services. From there I moved into high-throughput backends on Kafka, AWS and the JVM, and then into the question every system starts with: who are you, and what are you allowed to do?</p>
          <p>Now I own architecture end to end, from design and threat modelling to the code in production.</p>
          <div className="actions"><Link className="btn" to="/profile">Read my profile</Link></div>
        </div>
      </section>

      <section id="work" className="wrap section">
        <div className="section-head"><h2>Three problems I like</h2></div>
        {WORK.map((w) => (
          <article className="work two" key={w.title}>
            <div className="work-clip" style={{ '--edge': w.edge }}><Clip src={w.clip} poster={w.poster} label={w.label} /></div>
            <div><h3>{w.title}</h3><p>{w.text}</p></div>
          </article>
        ))}
      </section>

      <section className="wrap section">
        <div className="section-head"><h2>Each job sits on the last</h2><p>Pick a layer to pull it out of the stack.</p></div>
        <CareerStack stories={stories} />
      </section>

      <section className="wrap section">
        <div className="section-head"><h2>What I type with</h2></div>
        <SkillKeyboard />
      </section>

      <section className="wrap section projects-section">
        <div className="section-head"><h2>Built on my own time</h2></div>
        <div className="projects">
          {PROJECTS.map((p) => (
            <Tilt key={p.name} className={`c-${p.color}`}>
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
