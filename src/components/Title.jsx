import "../assets/styles/title.css";

const Title = ({ title, subtitle, as: Heading = "h1" }) => {
  return (
    <div className="title">
      <Heading className="section-title">{title}</Heading>
      <p className="section-subtitle">{subtitle}</p>
    </div>
  );
};

export default Title;
