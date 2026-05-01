import '../styles/pages/research.css';

function Research() {
  return (
    <section className="page">
      <h1>AI Security Research — Honors Thesis</h1>
      <p className="muted">ASU Barrett, The Honors College · January 2026 – Present</p>

      <h2>What I&apos;m researching</h2>
      <p>
        I&apos;m studying prompt injection attacks against Claude Code&apos;s file-based memory architecture, with a focus on
        how memory extraction behavior can be manipulated across sessions.
      </p>

      <h2>Why it matters</h2>
      <p>
        Persistent cross-session compromise through memory pathways is an underexplored attack surface. If untrusted
        instructions can be stored and reactivated later, the security model has to account for delayed and indirect
        influence rather than only immediate prompt content.
      </p>

      <h2>Methodology / what I&apos;ve found so far</h2>
      <p>
        So far, I&apos;ve mapped a two-tier memory structure composed of a MEMORY.md index and named memory files, and I&apos;ve
        identified conditions that appear to trigger memory writes in pilot sessions.
      </p>

      <h2>What&apos;s next</h2>
      <p>[To be added.]</p>

      <p className="muted">Updated May 2026</p>
    </section>
  );
}

export default Research;
