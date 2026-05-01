import '../styles/pages/work.css';

const roles = [
  {
    company: 'Amazon Web Services',
    date: 'Summer 2025',
    role: 'Software Development Intern',
    location: 'Herndon, Virginia',
    description:
      'I designed and implemented AWS::CertificateAuthorityV2, a CloudFormation resource and L1 CDK construct that simplified full certificate authority lifecycle management in a single stack. I also built lifecycle logic for online and offline subordinate CAs and an audit-focused L3 construct that used CloudTrail, EventBridge, Lambda, and CloudWatch to automate certificate-signing verification and alerting. Together, this reduced customer configuration overhead while making PKI workflows safer and easier to adopt at scale.'
  },
  {
    company: 'ASU Center for Engagement Science',
    date: 'December 2024 – Present',
    role: 'Research Assistant',
    location: 'Tempe, Arizona',
    description:
      'I built Bounce Back Trainer, an iOS app using SwiftUI and AVFoundation to help athletes capture and analyze soccer training sessions directly on-device. I implemented a frame-by-frame processing pipeline with CoreML inference and video export, and designed camera concurrency controls to keep real-time processing stable. This work sits at the intersection of usable product design and practical machine learning performance on constrained devices.'
  },
  {
    company: 'Probe',
    date: 'December 2025 – Present',
    role: 'Founding Software Engineer',
    location: 'Remote',
    description:
      'At Probe, I co-built an AI developer tool that generates, validates, and merges Jest tests for JavaScript repositories. I helped design a two-phase architecture where the model proposes test structure and a Node.js VM sandbox computes deterministic expected values, which reduces hallucinated assertions. I also built a Babel AST pipeline to parse code, infer function behavior, and prioritize high-value test targets for automation.'
  },
  {
    company: 'General Dynamics Mission Systems',
    date: 'January 2026 – Present',
    role: 'Secure Kubernetes Project',
    location: 'Project Collaboration',
    description:
      'I authored security-focused automation scripts for a hardened OpenShift reference implementation, including one script that provisions secure namespaces and another that audits cluster controls in a non-destructive way. The goal was to make strong defaults and repeatable compliance checks easy for teams working in sensitive environments. This project sharpened my focus on practical security engineering that can be operationalized by real teams.'
  }
];

function Work() {
  return (
    <section className="page">
      <h1>Work</h1>
      {roles.map((item) => (
        <article className="role" key={item.company}>
          <div className="role-head">
            <h2>{item.company}</h2>
            <p>{item.date}</p>
          </div>
          <div className="role-subhead">
            <p>{item.role}</p>
            <p>{item.location}</p>
          </div>
          <p>{item.description}</p>
        </article>
      ))}
    </section>
  );
}

export default Work;
