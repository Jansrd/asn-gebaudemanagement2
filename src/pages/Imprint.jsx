import "../assets/styles/imprint.css";
import Title from "../components/Title";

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
            Telefon: +49 17684560147
            <br />
            E-Mail: <span id="imprint-email">info@asn-ulm.de</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Imprint;
