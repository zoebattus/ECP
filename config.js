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
  title: "Analyse des pratiques professionnelles",
 
  // Page 1 : Présentation
  instructions: `
    <p>Bienvenue dans cette étude sur l'analyse de pratique professionnelle.
    Votre participation durera environ <strong>10 minutes</strong>. 
    Vous devrez enregistrer votre réponse à l'aide du microphone de votre ordinateur. 
    Assurez vous d'avoir le matériel nécessaire pour participer à cette étude.</p>
    <ul>
      <li>Assurez-vous d'être dans un endroit calme.</li>
      <li>Autorisez l'accès au microphone lorsque votre navigateur vous le demandera.</li>
    </ul>
  ,


  // Page 2 : Consignes
  instructions: 
    
    <p> Vous allez découvrir une situation que vous pourriez rencontrer dans votre environnement professionnel. IL vous sera ensuite présenté une question à laquelle vous devrez répondre oralement. 
    l'aide de votre microphone.
    Je vous demande de réfléchir à voix haute. 
    Dites-moi ce que vous comprenez de la situation, ce que vous en pensez, les questions que vous vous posez et comment vous envisageriez de réagir. 
    Il n'y a pas de bonne ou de mauvaise réponse. Le but est uniquement de porduire une réponse sincère et spontanée.</p>
    <ul>
      <li>Assurez-vous d'être dans un endroit calme.</li>
      <li>Autorisez l'accès au microphone lorsque votre navigateur vous le demandera.</li>
    </ul>
  `,

  // Page 3 : Champs du formulaire (tu peux en ajouter ou retirer ici)
  participantFields: [
    { id: "nom", label: "Nom", type: "text", required: true, placeholder: "Ex. Dupont" },
    { id: "prenom", label: "Prénom", type: "text", required: true, placeholder: "Ex. Camille" },
    { id: "email", label: "Email ou Numéro étudiant (optionnel)", type: "text", required: false, placeholder: "Ex. camille@univ.fr" }
  ],

  // Page 4 : Mise en situation
  situationTitle: "Mise en situation",
  situationText: `
    <p><em>[Texte de la situation à modifier ici]</em></p>
    <p>Imaginez que vous êtes confronté(e) à la scène suivante : vous devez prendre une décision rapide alors que plusieurs informations contradictoires vous parviennent simultanément...</p>
  `,

  // Page 5 : Questions avec réponse vocale (tu peux en ajouter autant que souhaité)
  questions: [
    {
      id: "q1",
      title: "Question 1 / 2",
      prompt: "Quelle est votre première réaction face à cette situation et pourquoi ?"
    },
    {
      id: "q2",
      title: "Question 2 / 2",
      prompt: "Quels éléments précis ont guidé votre choix ?"
    }
  ],

  // Page 6 : Remerciements
  thankYouText: `
    <p>Vos réponses audio et vos informations ont bien été enregistrées.</p>
    <p>Merci beaucoup pour votre contribution à cette recherche !</p>
  `
};
