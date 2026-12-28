import Section from "./Section.jsx";

const resume = `${import.meta.env.BASE_URL}resume.pdf`;

export default function Resume() {
  return (
    <Section id="resume" title="Resume">
      <p>Want the full details? Take a look at my resume.</p>
      <div className="buttons">
        <a className="btn solid" href={resume} target="_blank">View Resume</a>
        <a className="btn" href={resume} download="Vishrutha_Gopa_Resume.pdf">Download PDF</a>
      </div>
    </Section>
  );
}
