export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export type LegalPage = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  updated: string;
  translationNote?: string;
  sections: LegalSection[];
};

const imprintDe: LegalPage = {
  metaTitle: "Impressum | Taxi-Werbung.org",
  metaDescription: "Impressum und Anbieterkennzeichnung von Taxi-Werbung.org gemäß § 5 DDG.",
  title: "Impressum",
  updated: "Stand: Dezember 2026",
  sections: [
    {
      heading: "Beratung, Ausführung und Werbung",
      paragraphs: [
        "Taxi-Werbung.org",
        "Telefon: +49 152 58565656",
        "E-Mail: info@taxi-werbung.org",
        "Website: taxi-werbung.org",
      ],
    },
    {
      heading: "Vertragsabwicklung und Anbieter im Sinne von § 5 DDG",
      paragraphs: [
        "Euro Verkehrs-Werbung GmbH",
        "Bultmannsort 55",
        "49453 Wetschen",
        "Deutschland",
        "Vertreten durch den Geschäftsführer: Detlef Zeich",
        "Registergericht: Amtsgericht Walsrode",
        "Registernummer: HRB 209818",
        "USt-IdNr.: DE348414485",
      ],
    },
  ],
};

const imprintEn: LegalPage = {
  metaTitle: "Imprint | Taxi-Werbung.org",
  metaDescription: "Legal notice (Impressum) for Taxi-Werbung.org, as required under German law (§ 5 DDG).",
  title: "Imprint",
  updated: "Last updated: December 2026",
  sections: [
    {
      heading: "Consulting, Execution and Advertising",
      paragraphs: [
        "Taxi-Werbung.org",
        "Phone: +49 152 58565656",
        "Email: info@taxi-werbung.org",
        "Website: taxi-werbung.org",
      ],
    },
    {
      heading: "Contract Processing and Provider pursuant to Section 5 DDG (German Digital Services Act)",
      paragraphs: [
        "Euro Verkehrs-Werbung GmbH",
        "Bultmannsort 55",
        "49453 Wetschen",
        "Germany",
        "Represented by the Managing Director: Detlef Zeich",
        "Register Court: Amtsgericht Walsrode",
        "Registration Number: HRB 209818",
        "VAT ID: DE348414485",
      ],
    },
  ],
};

const privacyDe: LegalPage = {
  metaTitle: "Datenschutzerklärung | Taxi-Werbung.org",
  metaDescription: "Datenschutzerklärung von Taxi-Werbung.org gemäß DSGVO.",
  title: "Datenschutzerklärung",
  updated: "Stand: Dezember 2026",
  sections: [
    {
      heading: "Verantwortlicher",
      paragraphs: [
        "Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:",
        "Euro Verkehrs-Werbung GmbH",
        "Bultmannsort 55",
        "49453 Wetschen",
        "Deutschland",
        "Vertreten durch den Geschäftsführer: Detlef Zeich",
        "Telefon: +49 152 58565656",
        "E-Mail: info@taxi-werbung.org",
      ],
    },
    {
      heading: "Hosting und Zugriffsdaten (Server-Logfiles)",
      paragraphs: [
        "Beim Aufrufen dieser Website werden durch den technischen Hosting-Dienstleister automatisch Informationen erfasst, die Ihr Browser übermittelt (sogenannte Server-Logfiles). Dies sind insbesondere:",
      ],
      list: [
        "IP-Adresse des anfragenden Endgeräts",
        "Datum und Uhrzeit des Zugriffs",
        "Name und URL der abgerufenen Seite",
        "Verwendeter Browser und Betriebssystem",
      ],
    },
    {
      heading: "",
      paragraphs: [
        "Diese Daten sind technisch erforderlich, um die Website stabil und sicher auszuliefern. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren Bereitstellung der Website). Eine Zusammenführung dieser Daten mit anderen Datenquellen findet nicht statt.",
      ],
    },
    {
      heading: "Kontaktaufnahme per E-Mail, Telefon oder Kontaktformular",
      paragraphs: [
        "Wenn Sie uns per E-Mail, Telefon oder über ein auf der Website bereitgestelltes Formular kontaktieren, werden Ihre angegebenen Daten (z. B. Name, Unternehmen, E-Mail-Adresse, Telefonnummer sowie Ihr Anliegen) zum Zweck der Bearbeitung Ihrer Anfrage und für mögliche Anschlussfragen gespeichert und verarbeitet.",
        "Rechtsgrundlage hierfür ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen oder Vertragserfüllung) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der effizienten Bearbeitung geschäftlicher Anfragen). Diese Daten geben wir nicht ohne Ihre Einwilligung an unbeteiligte Dritte weiter.",
      ],
    },
    {
      heading: "Speicherdauer",
      paragraphs: [
        "Wir speichern personenbezogene Daten nur so lange, wie es für die Bearbeitung Ihrer Anfrage oder zur Erfüllung gesetzlicher Aufbewahrungspflichten erforderlich ist.",
      ],
    },
    {
      heading: "Ihre Rechte als betroffene Person",
      paragraphs: [
        "Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf:",
      ],
      list: [
        "Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten (Art. 15 DSGVO)",
        "Berichtigung unrichtiger Daten (Art. 16 DSGVO)",
        "Löschung Ihrer Daten, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen (Art. 17 DSGVO)",
        "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
        "Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)",
        "Datenübertragbarkeit (Art. 20 DSGVO)",
      ],
    },
    {
      heading: "",
      paragraphs: [
        "Zudem steht Ihnen ein Beschwerderecht bei der zuständigen Datenschutz-Aufsichtsbehörde zu.",
      ],
    },
  ],
};

const privacyEn: LegalPage = {
  metaTitle: "Privacy Policy | Taxi-Werbung.org",
  metaDescription: "Privacy policy of Taxi-Werbung.org in accordance with the GDPR.",
  title: "Privacy Policy",
  updated: "Last updated: December 2026",
  sections: [
    {
      heading: "Controller",
      paragraphs: [
        "The controller responsible for data processing on this website within the meaning of the General Data Protection Regulation (GDPR) is:",
        "Euro Verkehrs-Werbung GmbH",
        "Bultmannsort 55",
        "49453 Wetschen",
        "Germany",
        "Represented by the Managing Director: Detlef Zeich",
        "Phone: +49 152 58565656",
        "Email: info@taxi-werbung.org",
      ],
    },
    {
      heading: "Hosting and Access Data (Server Log Files)",
      paragraphs: [
        "When you visit this website, the technical hosting provider automatically collects information transmitted by your browser (so-called server log files). This includes in particular:",
      ],
      list: [
        "IP address of the requesting device",
        "Date and time of access",
        "Name and URL of the accessed page",
        "Browser and operating system used",
      ],
    },
    {
      heading: "",
      paragraphs: [
        "This data is technically required to deliver the website stably and securely. The legal basis is Art. 6(1)(f) GDPR (legitimate interest in providing a secure website). This data is not merged with other data sources.",
      ],
    },
    {
      heading: "Contact by Email, Phone, or Contact Form",
      paragraphs: [
        "If you contact us by email, phone, or via a form provided on the website, the details you provide (e.g., name, company, email address, phone number, and your inquiry) will be stored and processed for the purpose of handling your request and any follow-up questions.",
        "The legal basis for this is Art. 6(1)(b) GDPR (pre-contractual measures or performance of a contract) or Art. 6(1)(f) GDPR (legitimate interest in efficiently handling business inquiries). We do not pass this data on to unauthorized third parties without your consent.",
      ],
    },
    {
      heading: "Retention Period",
      paragraphs: [
        "We store personal data only for as long as necessary to process your inquiry or to comply with statutory retention obligations.",
      ],
    },
    {
      heading: "Your Rights as a Data Subject",
      paragraphs: [
        "Under applicable legal provisions, you have the right at any time to:",
      ],
      list: [
        "Obtain information about your personal data stored by us (Art. 15 GDPR)",
        "Rectification of inaccurate data (Art. 16 GDPR)",
        "Erasure of your data, unless statutory retention obligations prevent this (Art. 17 GDPR)",
        "Restriction of processing (Art. 18 GDPR)",
        "Object to processing (Art. 21 GDPR)",
        "Data portability (Art. 20 GDPR)",
      ],
    },
    {
      heading: "",
      paragraphs: [
        "You also have the right to lodge a complaint with the competent data protection supervisory authority.",
      ],
    },
  ],
};

export function getImprint(locale: string): LegalPage {
  return locale === "en" ? imprintEn : imprintDe;
}

export function getPrivacy(locale: string): LegalPage {
  return locale === "en" ? privacyEn : privacyDe;
}