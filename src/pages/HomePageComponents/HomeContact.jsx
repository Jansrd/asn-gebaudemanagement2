import { useRef, useState } from "react";
import Title from "../../components/Title";
import emailjs from "@emailjs/browser";
import { Link } from "react-router-dom";
import { MdLocationOn } from "react-icons/md";
import map from "../../assets/images/map-eckstrasse.webp";
import { EMAIL, PHONE } from "../../company";

export default function HomeContact() {
  const form = useRef();
  const [checked, setChecked] = useState(false);
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    if (sending) return;

    if (checked === true) {
      const formElement = e.target;
      setSending(true);
      emailjs
        .sendForm(
          import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_5vi1w7k",
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_pbhl5qa",
          form.current,
          {
            publicKey:
              import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "zbBbwVR3R-ED_J2Q7",
          }
        )
        .then(
          () => {
            formElement.reset();
            setChecked(false);
            alert(
              "Die Nachricht wurde gesendet, wir werden so schnell wie möglich antworten. Vielen Dank."
            );
          },
          (error) => {
            console.error("EmailJS send failed", error);
            alert(
              `Die Nachricht konnte leider nicht gesendet werden. Bitte rufen Sie uns an (${PHONE}) oder schreiben Sie an ${EMAIL}.`
            );
          }
        )
        .finally(() => setSending(false));
    } else {
      alert(
        "Akzeptieren Sie die Datenschutzerklärung und versuchen Sie es erneut."
      );
    }
  };

  return (
    <div className="home-contact">
      <div className="home-contact-top">
        <Title
          as="h2"
          title="Kontaktieren Sie uns"
          subtitle="Kontaktieren Sie uns und wir werden uns bald bei Ihnen melden."
        />
      </div>
      <div className="home-contact-middle" id="home-contact-middle">
        <a
          className="map-link"
          href="https://www.google.com/maps/place/Eckstra%C3%9Fe+7,+89250+Senden,+Germany/@48.3273409,10.0266518,17z/data=!3m1!4b1!4m6!3m5!1s0x479960f39c166e1b:0xb005c6235cb46f6a!8m2!3d48.3273374!4d10.0292267!16s%2Fg%2F11c24t_m6z?entry=ttu"
          target="_blank"
          rel="noreferrer"
        >
          <img
            src={map}
            alt="Karte: ASN Gebäudemanagement, Eckstraße 7, 89250 Senden"
          />
          <MdLocationOn className="map-pin" aria-hidden="true" />
          <span className="map-label">Route in Google Maps öffnen</span>
        </a>
        <a
          className="map-credit"
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
        >
          © OpenStreetMap contributors
        </a>
      </div>
      <div className="home-contact-bottom" id="home-contact-bottom">
        <form className="form" ref={form} onSubmit={sendEmail}>
          <div className="form-content">
            <div className="form-top" id="form-top">
              <input
                id="input-name"
                type="text"
                placeholder="Name"
                name="user_name"
                required
              />
              <input
                type="email"
                placeholder="E-Mail-Adresse"
                name="user_email"
                required
              />
            </div>
            <div className="form-middle" id="form-middle">
              <textarea
                className="textarea"
                type="text"
                placeholder="Nachricht"
                name="message"
                required
              />
            </div>
            <div className="form-bottom">
              <div className="checkbox" id="checkbox">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => setChecked(!checked)}
                  aria-labelledby="privacy-consent"
                />
                <Link to="/datenschutzerklärung" target="_blank">
                  <p id="privacy-consent">
                    Ich habe die Datenschutzerklärung zur Kenntnis genommen.
                  </p>
                </Link>
              </div>
              <button
                type="submit"
                className="btn-send"
                disabled={sending}
                aria-busy={sending}
                style={sending ? { cursor: "wait" } : undefined}
              >
                {sending ? "Wird gesendet…" : "Absenden"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
