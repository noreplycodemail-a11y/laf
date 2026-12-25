import art1Img from "../assets/images/art-1.jpg";
import comp1Img from "../assets/images/COMP1.webp";
import comp2Img from "../assets/images/COMP2.webp";
import comp3Img from "../assets/images/COMP3.webp";

export const ALL_COMPETITIONS = [
  {
    id: "art-contest-2027",
    isArtContest: true,
    eyebrow: "ART CONTEST 2027",
    title: "Art Contest 2027",
    description:
      "An opportunity for young minds to express their imagination through art, creativity and the architectural spirit of Lucknow.",
    image: art1Img,
    imageAlt: "LAF 3.0 Art Contest 2027 Poster",
    highlights: [
      { label: "Junior Group", value: "Classes 5 to 8" },
      { label: "Senior Group", value: "Classes 9 to 12" },
      { label: "Entry", value: "Free Registration" },
    ],
    deadline: "15 January 2027",
    qrImage: "/qr-codes/art-contest-qr.png",
    registrationLink: "https://scan.page/1Cagc1",
    downloadOptions: [
      { label: "Junior (Classes 5–8)", href: "/ART_CONTEST_JUNIOR.pdf" },
      { label: "Senior (Classes 9–12)", href: "/ART_CONTEST_SENIOR.pdf" },
    ],
  },
  {
    id: "installation-design",
    eyebrow: "INSTALLATION DESIGN COMPETITION",
    title: "Metamorphosis",
    description:
      "The process of transformation, where the idea evolves, the form changes and the space acquires a new identity.",
    image: comp1Img,
    imageAlt: "Installation Design Competition - Metamorphosis",
    prizes: [
      { label: "Winner", amount: "₹25,000", type: "trophy" },
      { label: "1st Runner-up", amount: "₹15,000", type: "medal" },
      { label: "2nd Runner-up", amount: "₹7,500", type: "medal" },
    ],
    deadline: "3 January 2027",
    pdfHref: "/com-1.pdf",
    posterImage: "/images/compition-01.png",
    qrImage: "/qr-codes/QRCODE.png",
    registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSfa97reN1h9cQXnjeAwEbeD2-FZwmB6z3YBvQE0lD7D5xfaKg/viewform?usp=dialog",
    registerUrl: "https://forms.gle/JiFG46tCRi2pxwAXA",
  },
  {
    id: "architectural-design",
    eyebrow: "ARCHITECTURAL DESIGN COMPETITION",
    title: "Exhibition Pavilion",
    theme: "Exhibition Pavilion at Gomti Riverfront",
    description: "Design for the river. Design for the people.",
    image: comp2Img,
    imageAlt: "Architectural Design Competition - Exhibition Pavilion",
    prizes: [
      { label: "Winner", amount: "₹15,000", type: "trophy" },
      { label: "1st Runner-up", amount: "₹10,000", type: "medal" },
      { label: "2nd Runner-up", amount: "₹7,500", type: "medal" },
    ],
    deadline: "3 January 2027",
    pdfHref: "/comps-2.pdf",
    posterImage: "/images/compition-02.png",
    qrImage: "/qr-codes/QRCODE.png",
    registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSfa97reN1h9cQXnjeAwEbeD2-FZwmB6z3YBvQE0lD7D5xfaKg/viewform?usp=dialog",
    registerUrl: "https://forms.gle/JiFG46tCRi2pxwAXA",
  },
  {
    id: "architectural-model-making",
    eyebrow: "ARCHITECTURAL MODEL-MAKING COMPETITION",
    title: "Work of My Favourite Architect",
    description: "Study. Interpret. Build.",
    image: comp3Img,
    imageAlt:
      "Architectural Model-Making Competition - Work of My Favourite Architect",
    prizes: [
      { label: "Winner", amount: "₹15,000", type: "trophy" },
      { label: "1st Runner-up", amount: "₹10,000", type: "medal" },
      { label: "2nd Runner-up", amount: "₹7,500", type: "medal" },
    ],
    deadline: "3 January 2027",
    pdfHref: "/comps-3.pdf",
    posterImage: "/images/copmpition-03.png",
    qrImage: "/qr-codes/QRCODE.png",
    registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSfa97reN1h9cQXnjeAwEbeD2-FZwmB6z3YBvQE0lD7D5xfaKg/viewform?usp=dialog",
    registerUrl: "https://forms.gle/JiFG46tCRi2pxwAXA",
  },
];

export const STUDENT_COMPETITIONS = ALL_COMPETITIONS.filter(
  (item) => !item.isArtContest
);
