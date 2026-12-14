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
        <p><em>Vous effectuez votre alternance depuis plusieurs mois dans une entreprise. Vous travaillez régulièrement avec un collègue qui occupe un poste similaire au vôtre.
Depuis plusieurs semaines, vous constatez que votre collègue arrive systématiquement avec 10 à 20 minutes de retard aux réunions d'équipe du matin.  
Ces retards obligent parfois les autres membres de l'équipe à répéter certaines informations ou à attendre avant de commencer.
Un jour, votre responsable fait une remarque devant toute l'équipe concernant le manque de ponctualité de ce collègue. 
Celui-ci répond simplement qu'il fait « de son mieux » et qu'il ne peut pas toujours maîtriser les imprévus.
Vous avez également remarqué que ce collègue quitte régulièrement son poste à l'heure, alors que d'autres membres de l'équipe restent parfois quelques minutes supplémentaires pour terminer leur travail.
Ces retards commencent à devenir un sujet de conversation au sein de votre équipe.</em></p>
      `,
      questionTitle: "Réponse orale — Situation 1",
      questionPrompt: "Que vous évoque cette situation? Quelles émotions suscite-t-elle chez vous? De quelle manière réagiriez vous ?"
    },
    {
      id: "sit_2",
      title: "Mise en situation 2",
      text: `
        <p><em>Vous effectuez votre alternance dans une entreprise depuis plusieurs mois. 
        Vous entretenez des relations cordiales avec les membres de votre équipe, mais vous ne fréquentez habituellement pas vos collègues en dehors du travail.
Depuis quelque temps, vous échangez régulièrement avec une collègue de votre service. Vous avez des centres d'intérêt communs et vous discutez parfois ensemble pendant les pauses.
Un vendredi après-midi, alors que vous terminez votre journée, cette collègue vous propose de sortir dîner avec elle le week-end suivant. 
Elle précise qu'il apprécie vos discussions et qu'il aimerait apprendre à mieux vous connaître en dehors du cadre professionnel.
Vous êtes surpris(e) par cette proposition, car vous ne vous attendiez pas à ce qu'un collègue souhaite développer une relation en dehors du travail.
Vous savez par ailleurs que ce collègue est plutôt sociable et qu'il lui arrive de proposer des sorties à d'autres personnes de l'entreprise. Toutefois, vous n'avez jamais été témoin de telles invitations.
Vous vous demandez si cette proposition relève simplement d'une volonté de sympathiser, d'une démarche visant à développer son réseau professionnel ou d'une intention plus personnelle.</em></p>
      `,
      questionTitle: "Réponse orale — Situation 2",
      questionPrompt: "Que vous évoque cette situation? Quelles émotions suscite-t-elle chez vous? De quelle manière réagiriez vous ?"
    },
    {
      id: "sit_3",
      title: "Mise en situation 3",
      text: `
        <p><em>Vous êtes en alternance depuis quelques mois dans un service où vous travaillez régulièrement avec plusieurs salariés.
Depuis votre arrivée, vous avez remarqué qu'une collègue répond souvent de manière assez sèche à vos questions.
Lorsque vous lui demandez des précisions sur une tâche, elle vous répond parfois brièvement.
Vous avez récemment remarqué qu'elle adopte une attitude beaucoup plus chaleureuse avec les autres membres de l'équipe : elle plaisante avec eux et prend le temps de discuter.
Lors d'une réunion quelques jours auparavant, votre responsable vous a indiqué que votre travail était satisfaisant et que vous progressiez normalement dans votre apprentissage.</em></p>
      `,
      questionTitle: "Réponse orale — Situation 3",
      questionPrompt: "Que vous évoque cette situation? Quelles émotions suscite-t-elle chez vous? De quelle manière réagiriez vous ?"
    },
    {
      id: "sit_4",
      title: "Mise en situation 4",
      text: `
        <p><em>Vous êtes en alternance depuis plusieurs mois dans une entreprise. Votre travail est globalement apprécié et vous avez reçu quelques retours positifs de votre tuteur concernant votre progression.
Lors d'un échange informel, votre responsable vous annonce qu'il souhaiterait vous confier la coordination d'un petit projet qui doit être mis en place dans les prochaines semaines. 
Ce projet implique de travailler avec plusieurs salariés de l'entreprise et de présenter régulièrement l'avancement des travaux à la direction.
Votre responsable vous explique qu'il pense que vous avez les capacités nécessaires pour mener cette mission et que cela pourrait constituer une expérience intéressante pour votre parcours professionnel.
Vous êtes plutôt satisfait(e) de cette proposition, mais vous savez que plusieurs salariés plus expérimentés auraient également pu être sollicités. 
Vous avez d'ailleurs entendu récemment deux collègues exprimer leur intérêt pour ce projet.
Votre responsable ne vous a pas précisé pourquoi il vous avait choisi(e), ni si cette mission était accompagnée d'une adaptation de votre charge de travail habituelle.
Vous vous demandez donc si cette proposition traduit une véritable reconnaissance de vos compétences, une volonté de vous faire progresser ou simplement un besoin de répartir une charge de travail supplémentaire.</em></p>
      `,
      questionTitle: "Réponse orale — Situation 4",
      questionPrompt: "Que vous évoque cette situation? Quelle émotions suscite-t-elle chez vous? De quelle manière réagiriez vous ?"
    }
  ],

  // Page 6 : Remerciements
  thankYouText: `
    <p>Vos réponses audio ont bien été enregistrées sous votre code personnel.</p>
    <p>Merci beaucoup pour votre contribution à cette recherche !</p>
  `
};
