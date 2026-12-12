const firebaseConfig = {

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
  title: "Étude sur la perception et la prise de décision",
 
  // Page 1 : Consignes
  instructions: `
    <p>Bienvenue dans cette étude. Votre participation durera environ <strong>5 minutes</strong>.</p>
    <p>Vous allez lire une courte mise en situation, puis répondre oralement à quelques questions à l'aide de votre microphone.</p>
    <ul>
      <li>Assurez-vous d'être dans un endroit calme.</li>
      <li>Autorisez l'accès au microphone lorsque votre navigateur vous le demandera.</li>
    </ul>
  `,

  // Page 2 : Champs du formulaire (tu peux en ajouter ou retirer ici)
  participantFields: [
    { id: "nom", label: "Nom", type: "text", required: true, placeholder: "Ex. Dupont" },
    { id: "prenom", label: "Prénom", type: "text", required: true, placeholder: "Ex. Camille" },
    { id: "email", label: "Email ou Numéro étudiant (optionnel)", type: "text", required: false, placeholder: "Ex. camille@univ.fr" }
  ],

  // Page 3 : Mise en situation
  situationTitle: "Mise en situation",
  situationText: `
    <p><em>[Texte de la situation à modifier ici]</em></p>
    <p>Imaginez que vous êtes confronté(e) à la scène suivante : vous devez prendre une décision rapide alors que plusieurs informations contradictoires vous parviennent simultanément...</p>
  `,

  // Page 4 : Questions avec réponse vocale (tu peux en ajouter autant que souhaité)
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

  // Page 5 : Remerciements
  thankYouText: `
    <p>Vos réponses audio et vos informations ont bien été enregistrées.</p>
    <p>Merci beaucoup pour votre contribution à cette recherche !</p>
  `
};
