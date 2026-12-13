firebase.initializeApp(FIREBASE_CONFIG);
const db = firebase.database();

const TOTAL_STEPS = 6;

// État de la session
const sessionData = {
  participantId: "part_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
  info: {},
  audioResponses: {}
};

let currentQuestionIdx = 0;
let mediaRecorder = null;
let audioChunks = [];
let timerInterval = null;
let secondsElapsed = 0;
let currentAudioBase64 = null;

// Initialisation de l'interface
document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("study-title").textContent = STUDY_CONTENT.title;
  document.getElementById("presentation-title").textContent = STUDY_CONTENT.presentationTitle || "Présentation";
  document.getElementById("presentation-content").innerHTML = STUDY_CONTENT.presentationText || "";
  document.getElementById("instructions-title").textContent = STUDY_CONTENT.instructionsTitle || "Consignes";
  document.getElementById("instructions-content").innerHTML = STUDY_CONTENT.instructions || "";
  document.getElementById("situation-title").textContent = STUDY_CONTENT.situationTitle;
  document.getElementById("situation-content").innerHTML = STUDY_CONTENT.situationText;
  document.getElementById("thankyou-content").innerHTML = STUDY_CONTENT.thankYouText;

  buildFormFields();

  // Mode suivi des participants si ?admin=1 dans l'URL
  const params = new URLSearchParams(window.location.search);
  if (params.get("admin") === "1") {
    loadAdminView();
  }
});

function buildFormFields() {
  const container = document.getElementById("dynamic-fields");
  STUDY_CONTENT.participantFields.forEach(field => {
    const div = document.createElement("div");
    div.className = "form-group";
    div.innerHTML = `
      <label for="field-${field.id}">${field.label}${field.required ? " *" : ""}</label>
      <input type="${field.type}" id="field-${field.id}" name="${field.id}"
             placeholder="${field.placeholder || ""}" ${field.required ? "required" : ""} />
    `;
    container.appendChild(div);
  });
}

function goToStep(stepNumber) {
  document.querySelectorAll(".step").forEach(el => el.classList.remove("active"));
  document.getElementById(`step-${stepNumber}`).classList.add("active");
  document.getElementById("progress-fill").style.width = `${Math.round((stepNumber / TOTAL_STEPS) * 100)}%`;

  if (stepNumber === 5) {
    renderQuestion(0);
  }
}

// Soumission des coordonnées (Étape 3)
document.getElementById("participant-form").addEventListener("submit", (e) => {
  e.preventDefault();
  STUDY_CONTENT.participantFields.forEach(field => {
    sessionData.info[field.id] = document.getElementById(`field-${field.id}`).value.trim();
  });
  goToStep(4);
});

// Affichage d'une question (Étape 5)
function renderQuestion(index) {
  currentQuestionIdx = index;
  currentAudioBase64 = null;
  const q = STUDY_CONTENT.questions[index];

  document.getElementById("question-title").textContent = q.title;
  document.getElementById("question-prompt").textContent = q.prompt;
  document.getElementById("rec-status").textContent = "Prêt à enregistrer";
  document.getElementById("rec-status").classList.remove("recording");
  document.getElementById("rec-timer").textContent = "00:00";

  const preview = document.getElementById("audio-preview");
  preview.style.display = "none";
  preview.src = "";

  const btnNext = document.getElementById("btn-next-question");
  btnNext.disabled = true;
  btnNext.textContent = (index === STUDY_CONTENT.questions.length - 1)
    ? "Terminer et envoyer"
    : "Question suivante";
}

// Contrôles Audio (MediaRecorder)
document.getElementById("btn-record").addEventListener("click", async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioChunks = [];
    // Débit léger (32 kbps) idéal pour stockage direct dans Realtime Database
    mediaRecorder = new MediaRecorder(stream, { audioBitsPerSecond: 32000 });

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) audioChunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || "audio/webm" });
      const url = URL.createObjectURL(blob);
      const preview = document.getElementById("audio-preview");
      preview.src = url;
      preview.style.display = "block";

      // Conversion en Base64 pour Firebase Realtime Database
      const reader = new FileReader();
      reader.onloadend = () => {
        currentAudioBase64 = reader.result;
        document.getElementById("btn-next-question").disabled = false;
      };
      reader.readAsDataURL(blob);

      stream.getTracks().forEach(track => track.stop());
    };

    mediaRecorder.start();
    startTimer();
    document.getElementById("rec-status").textContent = "Enregistrement en cours...";
    document.getElementById("rec-status").classList.add("recording");
    document.getElementById("btn-record").disabled = true;
    document.getElementById("btn-stop").disabled = false;
    document.getElementById("btn-next-question").disabled = true;
  } catch (err) {
    alert("Impossible d'accéder au microphone. Vérifiez les autorisations de votre navigateur.");
  }
});

document.getElementById("btn-stop").addEventListener("click", () => {
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.stop();
    stopTimer();
    document.getElementById("rec-status").textContent = "Enregistrement terminé (vous pouvez réécouter ou recommencer)";
    document.getElementById("rec-status").classList.remove("recording");
    document.getElementById("btn-record").disabled = false;
    document.getElementById("btn-stop").disabled = true;
  }
});

document.getElementById("btn-next-question").addEventListener("click", async () => {
  const q = STUDY_CONTENT.questions[currentQuestionIdx];
  sessionData.audioResponses[q.id] = {
    question: q.prompt,
    duration_sec: secondsElapsed,
    audio_data_url: currentAudioBase64
  };

  if (currentQuestionIdx < STUDY_CONTENT.questions.length - 1) {
    renderQuestion(currentQuestionIdx + 1);
  } else {
    goToStep(6);
    await saveToFirebase();
  }
});

function startTimer() {
  secondsElapsed = 0;
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    secondsElapsed++;
    const mins = String(Math.floor(secondsElapsed / 60)).padStart(2, "0");
    const secs = String(secondsElapsed % 60).padStart(2, "0");
    document.getElementById("rec-timer").textContent = `${mins}:${secs}`;
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

// Sauvegarde dans Firebase Realtime Database
async function saveToFirebase() {
  const indicator = document.getElementById("save-indicator");
  try {
    await firebase.auth().signInAnonymously();
    const payload = {
      info: sessionData.info,
      responses: sessionData.audioResponses,
      submitted_at: firebase.database.ServerValue.TIMESTAMP,
      user_agent: navigator.userAgent
    };

    // 1. Sauvegarde complète (données + audio)
    await db.ref(`participants/${sessionData.participantId}`).set(payload);

    // 2. Index léger pour voir rapidement qui a participé
    await db.ref(`participants_index/${sessionData.participantId}`).set({
      nom: sessionData.info.nom || "",
      prenom: sessionData.info.prenom || "",
      submitted_at: firebase.database.ServerValue.TIMESTAMP
    });

    indicator.textContent = "Enregistrement confirmé.";
    indicator.style.background = "#dcfce7";
    indicator.style.color = "#166534";
  } catch (error) {
    console.error(error);
    indicator.textContent = "Erreur lors de la sauvegarde : " + error.message;
    indicator.style.background = "#fee2e2";
    indicator.style.color = "#991b1b";
  }
}

// Vue de suivi des participants (?admin=1)
async function loadAdminView() {
  document.querySelectorAll(".step").forEach(el => el.classList.remove("active"));
  document.getElementById("step-admin").classList.add("active");
  document.querySelector(".progress-bar").style.display = "none";

  await firebase.auth().signInAnonymously();
  const listEl = document.getElementById("participants-list");

  db.ref("participants_index").on("value", (snap) => {
    const data = snap.val();
    if (!data) {
      listEl.innerHTML = "<p>Aucun participant enregistré pour le moment.</p>";
      return;
    }
    listEl.innerHTML = Object.entries(data).map(([id, p]) => {
      const date = p.submitted_at ? new Date(p.submitted_at).toLocaleString("fr-FR") : "Date inconnue";
      return `
        <div class="participant-item">
          <strong>${p.prenom} ${p.nom}</strong> <span style="color:#64748b; font-size:0.85rem;">(${id})</span><br/>
          <small>Participé le : ${date}</small>
        </div>
      `;
    }).join("");
  });
}
