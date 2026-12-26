import "../assets/styles/imprint.css";
import Title from "../components/Title";
import { EMAIL, PHONE } from "../company";

const Imprint = () => {
  return (
    <div className="imprint">
      <div className="imprint-content" id="imprint-content">
        <h1>
          <Title title="Impressum" />
        </h1>

        <div className="imprint-company">
          <p>
            Angaben gemäß § 5 DDG
            <br />
            ASN Gebäudemanagement
            <br />
            <span>Inhaber:</span> Slavisa Radivojac
          </p>
        </div>
        <div className="imprint-employer">
          <p>
            Eckstraße 7
            <br />
            89250 Senden
            <br />
            <span>Kontakt</span>
            <br />
            Telefon: {PHONE}
            <br />
            E-Mail: <span id="imprint-email">{EMAIL}</span>
          </p>
        </div>
        <div className="imprint-employer">
          <p>
            <span>
              Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:
            </span>
            <br />
            DE432998926
          </p>
        </div>
      </div>
    </div>
  );
};

export default Imprint;
