function About() {
  return (
    <section className="about">
      <h1>About CSEC Blog</h1>
      <p>
        CSEC Blog is a simple multi-page React app built for the CSEC Dev
        Bootcamp (Session 4: Hooks, Routing and Forms).
      </p>
      <ul>
        <li>Posts are loaded from the JSONPlaceholder API with useEffect.</li>
        <li>Pages use React Router, with no page reloads.</li>
        <li>New posts are written in a controlled, validated form.</li>
      </ul>
      <p>Made by Nahom.</p>
    </section>
  );
}

export default About;
