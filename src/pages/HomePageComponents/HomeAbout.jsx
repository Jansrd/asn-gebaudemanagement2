import Title from "../../components/Title";
import { ABOUT_CLAIM, ABOUT_INTRO } from "../../company";

export default function HomeAbout() {
  return (
    <div className="home-about">
      <div className="home-about-left">
        <Title
          as="h2"
          title="Warum wir?"
          subtitle="Entdecken Sie, was uns zu Ihrem idealen Partner macht."
        />
      </div>
      <div>
        <div className="vertical-line-2" id="vertical-line-2"></div>
      </div>

      <div className="home-about-right">
        <p>
          {ABOUT_INTRO} {ABOUT_CLAIM}
        </p>
      </div>
    </div>
  );
}
