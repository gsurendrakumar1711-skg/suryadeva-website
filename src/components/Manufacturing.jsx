import { process } from "../data/siteData";

function Manufacturing() {
  return (
    <section id="process" className="process section">
      <p className="sectionTag">OUR PROCESS</p>
      <h2>How We Handle Your Panel Requirement</h2>
      <p className="sectionText">
        From requirement discussion to testing and delivery, we follow a clear
        manufacturing workflow.
      </p>

      <div className="processGrid">
        {process.map((item) => (
          <div className="processCard" key={item.step}>
            <div className="stepNo">{item.step}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Manufacturing;