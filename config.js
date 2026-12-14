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
    <p>Pour garantir l'anonymat de vos données, aucune information nominative (ni nom, ni prénom, ni adresse email) ne vous est demandée. 
    Vous allez simplement créer un <strong>code personnel unique</strong> qui permettra d'identifier votre participation de manière anonyme.</p>
    <p>Votre participation durera environ <strong>5 minutes</strong>.</p>
    <ul>
      <li>Assurez-vous d'être dans un endroit calme et de disposer d'un micro fonctionnel.</li>
      <li>Autorisez l'accès au micro lorsque votre navigateur vous le demandera.</li>
      <li>Assurez-vous que le niveau du micro n'est pas trop fort.</li>
      <li>Allez jusqu'à la page finale pour que vos réponses soient bien enregistrées.</li>
    </ul>
  `,

  // Page 2 : Consignes
  instructionsTitle: "Consignes",
  instructions: `
    <p>Vous allez découvrir 2 situations que vous pourriez rencontrer dans votre environnement professionnel.</p>
    <p>Après chaque situation, quelques questions vous serons présentées pour vous aider à décrire ce que vous pensez.</p>
    <p>Attention! Lisez attentivement chaque situation. Une fois que vous passerez à l'étape d'analyse, vous ne pourrez plus revenir en arrière.</p>
    <p>Lors de l'analyse, il s'agit simplement de réfléchir à voix haute. </p>
    <p>Décrivez ce que vous comprenez de la situation, ce que vous en pensez et comment vous envisageriez de réagir.</p>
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
      title: "Mise en situation - Lisez attentivement",
      text: `
        <p><em>Vous effectuez votre alternance depuis plusieurs mois dans une entreprise. Vous travaillez régulièrement avec un collègue qui occupe un poste similaire au vôtre.
Depuis plusieurs semaines, vous constatez que votre collègue arrive systématiquement avec 10 à 20 minutes de retard aux réunions d'équipe du matin.  
Ces retards obligent parfois les autres membres de l'équipe à répéter certaines informations ou à attendre avant de commencer.
Un jour, votre responsable fait une remarque devant toute l'équipe concernant le manque de ponctualité de ce collègue. 
Celui-ci répond simplement qu'il fait « de son mieux » et qu'il ne peut pas toujours maîtriser les imprévus.
Ces retards commencent à devenir un sujet de conversation au sein de votre équipe.</em></p>
      `,
      questionTitle: "Votre analyse",
      questionPrompt: "Que vous évoque cette situation? Quelles émotions suscite-t-elle chez vous? De quelle manière réagiriez vous ?"
    },
    {
      id: "sit_2",
      title: "Mise en situation - Lisez attentivement",
      text: `
        <p><em>Vous travaillez depuis plusieurs mois dans une entreprise en tant qu'alternant(e). 
Votre travail est globalement apprécié et votre tuteur a récemment souligné les progrès réalisés par les alternants de votre service.
Votre responsable annonce à l'équipe qu'il souhaite confier à un alternant la coordination d'un petit projet qui doit être mis en place dans les prochaines semaines. 
Cette mission implique de travailler avec plusieurs salariés de l'entreprise et de présenter régulièrement l'avancement des travaux à la direction.
Il propose cette responsabilité à un alternant de votre équipe. Il estime que celui-ci possède les capacités nécessaires pour mener cette mission et que cela pourrait constituer une expérience intéressante pour son parcours professionnel.
Vous savez que cet alternant est arrivé dans l'entreprise à peu près au même moment que vous. 
Vous avez constaté que son travail est apprécié, mais vous avez également remarqué que plusieurs autres alternants de l'équipe auraient pu prétendre à cette responsabilité. 
Deux d'entre eux avaient d'ailleurs exprimé leur intérêt pour le projet.</em></p>
      `,
      questionTitle: "Votre analyse",
      questionPrompt: "Que vous évoque cette situation? Quelle émotions suscite-t-elle chez vous? De quelle manière réagiriez vous ?"
    }
  ],

  // Page 6 : Remerciements
  thankYouText: `
    <p>Vos réponses audio ont bien été enregistrées sous votre code personnel.</p>
    <p>Merci beaucoup pour votre contribution à cette recherche !</p>
  `
};
