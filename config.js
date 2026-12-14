// 1. CONFIGURATION FIREBASE
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDzjzPz4F5T3XXrG60DyHlOVLPtZIa76SA",
  authDomain: "ecp-phase-1.firebaseapp.com",
  databaseURL: "https://ecp-phase-1-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "ecp-phase-1",
  storageBucket: "ecp-phase-1.firebasestorage.app",
  messagingSenderId: "334979374909",
  appId: "1:334979374909:web:cdb6a0b2b92f71cf41ef54",
  measurementId: "G-40KH3XKP01"
};

// 2. CONTENU MODIFIABLE DE L'EXPÉRIENCE
const STUDY_CONTENT = {
  title: "Etude sur l'analyse des pratiques professionnelles",

  // Page 1 : Présentation longue
  presentationTitle: "Présentation de l'étude",
  presentationText: `
    <p>Bienvenue dans cette étude sur l'analyse de pratique professionnelle.</p>
    <p>Cette étude se déroulera en deux sessions similaires. Vous vous apprêtez à effectuer la première session.</p>
    <p>Au cours de ces sessions, vous découvrirez plusieurs situations professionnelles et vous enregistrerez vos commentaires à l'aide du microphone de votre ordinateur.</p>
    <p>Pour garantir l'anonymat de vos données, aucune information nominative (ni nom, ni prénom, ni adresse email) ne vous est demandée. Vous allez simplement créer un <strong>code personnel unique</strong> qui permettra d'identifier votre participation de manière anonyme.</p>
    <p>Votre participation durera environ <strong>10 minutes</strong>.</p>
    <ul>
      <li>Assurez-vous d'être dans un endroit calme et de disposer d'un microphone fonctionnel.</li>
      <li>Autorisez l'accès au microphone lorsque votre navigateur vous le demandera.</li>
      <li>Allez jusqu'à la page finale de remerciements pour que vos réponses soient bien enregistrées.</li>
    </ul>
  `,

  // Page 2 : Consignes
  instructionsTitle: "Consignes",
  instructions: `
    <p>Vous allez découvrir 4 situations que vous pourriez rencontrer dans votre environnement professionnel. Après chaque situation, une question vous sera présentée et vous devrez y répondre oralement à l'aide de votre microphone.</p>
    <p>Il s'agit de réfléchir à voix haute: décrivez ce que vous comprenez de la situation, ce que vous en pensez et comment vous envisageriez de réagir.</p>
    <p>Il n'y a pas de bonne ou de mauvaise réponse. Le but est uniquement de produire une réponse sincère et spontanée.</p>
  `,

  // Page 3 : Code personnel unique d'anonymisation
  codeTitle: "Identification anonyme",
  codeInstructions: `
    <p>Veuillez créer un <strong>code personnel unique</strong> (par exemple : les trois premières lettres de votre ville de naissance suivies de votre mois de naissance, comme <code>TOU12</code>).</p>
    <p>Conservez le précieusement car il vous le sera demandé lors de la seconde session.</p>
  `,
  codeLabel: "Votre code personnel unique",
  codePlaceholder: "Ex. TOU12",
  codeMinLength: 4,

  // 4 mises en situation tirées au sort (1 question audio par situation)
  situations: [
    {
      id: "sit_1",
      title: "Mise en situation 1",
      text: `
        <p><em>[Texte de la situation 1 à modifier ici]</em></p>
      `,
      questionTitle: "Réponse orale — Situation 1",
      questionPrompt: "Quelle est votre analyse de cette situation et comment réagiriez-vous ?"
    },
    {
      id: "sit_2",
      title: "Mise en situation 2",
      text: `
        <p><em>[Texte de la situation 2 à modifier ici]</em></p>
      `,
      questionTitle: "Réponse orale — Situation 2",
      questionPrompt: "Quels éléments retenez-vous dans cette situation et quelles questions vous posez-vous ?"
    },
    {
      id: "sit_3",
      title: "Mise en situation 3",
      text: `
        <p><em>[Texte de la situation 3 à modifier ici]</em></p>
      `,
      questionTitle: "Réponse orale — Situation 3",
      questionPrompt: "Comment comprenez-vous cette situation et quelle réponse envisageriez-vous ?"
    },
    {
      id: "sit_4",
      title: "Mise en situation 4",
      text: `
        <p><em>[Texte de la situation 4 à modifier ici]</em></p>
      `,
      questionTitle: "Réponse orale — Situation 4",
      questionPrompt: "Quelle est votre réaction spontanée face à cette situation ?"
    }
  ],

  // Page 6 : Remerciements
  thankYouText: `
    <p>Vos réponses audio ont bien été enregistrées sous votre code personnel.</p>
    <p>Merci beaucoup pour votre contribution à cette recherche !</p>
  `
};
