import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiSearch, FiClipboard, FiLayout, FiCode,
  FiCheckCircle, FiUploadCloud, FiHeadphones, FiArrowRight,
} from 'react-icons/fi';
import { Reveal } from '../components/Reveal';
import { EASE } from '../utils/motion';
import '../styles/process.css';

const STEPS = [
  {
    num: '01',
    icon: FiSearch,
    title: 'Discovery',
    description: 'We analyze your business needs, goals, and challenges through detailed consultations to define the perfect solution.',
    output: 'Requirements brief',
  },
  {
    num: '02',
    icon: FiClipboard,
    title: 'Planning',
    description: 'We agree the plan up front: what gets built, in what order, by when, and what it will cost — before any work starts.',
    output: 'Plan & timeline',
  },
  {
    num: '03',
    icon: FiLayout,
    title: 'Design',
    description: 'We craft beautiful, intuitive UI/UX designs and interactive prototypes that align with your brand identity.',
    output: 'Prototype',
  },
  {
    num: '04',
    icon: FiCode,
    title: 'Development',
    description: 'Our engineers build your system in short cycles, so you see working software early and can steer it before it is finished.',
    output: 'Working version to try',
  },
  {
    num: '05',
    icon: FiCheckCircle,
    title: 'Testing',
    description: 'Rigorous QA testing across all devices and scenarios ensures your product is bug-free and production-ready.',
    output: 'Tested & approved',
  },
  {
    num: '06',
    icon: FiUploadCloud,
    title: 'Deployment',
    description: 'We put the system live without interrupting your work, and set up monitoring so problems are caught before you notice them.',
    output: 'Live system',
  },
  {
    num: '07',
    icon: FiHeadphones,
    title: 'Support',
    description: 'Post-launch, we provide ongoing maintenance, updates, training, and 24/7 technical support for your team.',
    output: 'Ongoing support',
  },
];

export default function Process() {
  const railRef = useRef(null);
  /* The rail's progress line fills as the visitor reads down the stages.
     scaleY only — composited, no layout. */
  const { scrollYProgress } = useScroll({ target: railRef, offset: ['start 75%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section className="section section--ink process-section" id="process">
      <div className="bg-grid" aria-hidden="true" />
      <div className="container">
        <div className="process-layout">
          <Reveal className="process-intro">
            <span className="section-label">How we work</span>
            <h2 className="section-title">
              A process you can <span>follow week by week</span>
            </h2>
            <p className="section-subtitle">
              A structured, transparent approach: you know what is being built, when you will
              see it, and what you receive at the end of every stage.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Book a free consultation <FiArrowRight size={16} />
            </Link>
          </Reveal>

          <div className="process-rail" ref={railRef}>
            <span className="process-rail__track" aria-hidden="true">
              <motion.span className="process-rail__fill" style={{ scaleY: progress }} />
            </span>
          <ol className="process-list">
            {STEPS.map(step => (
              <motion.li
                key={step.num}
                className="process-stage"
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <span className="stage-marker" aria-hidden="true">
                  <step.icon size={17} />
                </span>

                <div className="stage-body">
                  <div className="stage-head">
                    <span className="stage-num meta-mono">{step.num}</span>
                    <h3 className="stage-title">{step.title}</h3>
                  </div>
                  <p className="stage-desc">{step.description}</p>
                  <p className="stage-output">
                    <span className="stage-output__key meta-mono">You receive</span>
                    <span className="stage-output__val">{step.output}</span>
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
