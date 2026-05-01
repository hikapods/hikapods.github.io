import { Link } from 'react-router-dom';
import '../styles/pages/home.css';

function Home() {
  return (
    <section className="page home-page">
      <h1>Mahika Patil</h1>
      <p>
        I&apos;m a computer science student at Arizona State University studying security, building tools, and making
        things with my hands. I care about research that matters and work that&apos;s honest.
      </p>
      <p className="home-links">
        <Link to="/research">Research</Link> · <Link to="/work">Work</Link> · <Link to="/writing">Writing</Link> ·{' '}
        <Link to="/making">Making</Link> · <Link to="/hobbies">Hobbies</Link>
      </p>
      <p>
        <a href="mailto:mspatil3@asu.edu">mspatil3@asu.edu</a>
      </p>
    </section>
  );
}

export default Home;
