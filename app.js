firebase.initializeApp(FIREBASE_CONFIG);
const db = firebase.database();

const TOTAL_STEPS = 6;

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const orderedSituations = shuffleArray(STUDY_CONTENT.situations);

// État de la session
const sessionData = {
  participantId: "part_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
  personalCode: "",
  situationOrder: orderedSituations.map(s => s.id),
  audioResponses: {}
};

let currentSituationIdx = 0;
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

  document.getElementById("code-title").textContent = STUDY_CONTENT.codeTitle || "Identification";
  document.getElementById("code-instructions").innerHTML = STUDY_CONTENT.codeInstructions || "";
  if (STUDY_CONTENT.codeLabel) {
    document.getElementById("code-label").textContent = `${STUDY_CONTENT.codeLabel} *`;
  }
  const codeInput = document.getElementById("participant-code");
  if (STUDY_CONTENT.codePlaceholder) {
    codeInput.placeholder = STUDY_CONTENT.codePlaceholder;
  }
  if (STUDY_CONTENT.codeMinLength) {
    codeInput.minLength = STUDY_CONTENT.codeMinLength;
  }

  document.getElementById("thankyou-content").innerHTML = STUDY_CONTENT.thankYouText;
  document.getElementById("progress-fill").style.width = `${Math.round((1 / TOTAL_STEPS) * 100)}%`;

  renderSituation(0);

  // Mode suivi des participants si ?admin=1 dans l'URL
  const params = new URLSearchParams(window.location.search);
  if (params.get("admin") === "1") {
    loadAdminView();
  }
});

function renderSituation(sitIdx) {
  currentSituationIdx = sitIdx;
  const sit = orderedSituations[sitIdx];
  document.getElementById("situation-title").textContent =
    `Mise en situation - Lisez attentivement (${sitIdx + 1} / ${orderedSituations.length})`;
  document.getElementById("situation-content").innerHTML = sit.text;
}

function goToStep(stepNumber) {
  document.querySelectorAll(".step").forEach(el => el.classList.remove("active"));
  document.getElementById(`step-${stepNumber}`).classList.add("active");
  document.getElementById("progress-fill").style.width = `${Math.round((stepNumber / TOTAL_STEPS) * 100)}%`;

  if (stepNumber === 4) {
    renderSituation(currentSituationIdx);
  }
  if (stepNumber === 5) {
    renderQuestionForCurrentSituation();
  }
}

// Soumission du code personnel unique (Étape 3)
document.getElementById("participant-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const codeValue = document.getElementById("participant-code").value.trim();
  const minLen = STUDY_CONTENT.codeMinLength || 1;
  if (codeValue.length < minLen) {
    alert(`Veuillez saisir un code personnel d'au moins ${minLen} caractères.`);
    return;
  }
  sessionData.personalCode = codeValue;
  goToStep(4);
});

// Remise à zéro de l'enregistrement (lecteur, chrono, statut, boutons)
function resetRecording() {
  stopTimer();

  const preview = document.getElementById("audio-preview");
  preview.pause();
  if (preview.src && preview.src.startsWith("blob:")) {
    URL.revokeObjectURL(preview.src);
  }
  preview.removeAttribute("src");
  preview.load();
  preview.style.display = "none";

  currentAudioBase64 = null;
  audioChunks = [];
  secondsElapsed = 0;

  document.getElementById("rec-timer").textContent = "00:00";
  document.getElementById("rec-status").textContent = "Prêt à enregistrer";
  document.getElementById("rec-status").classList.remove("recording");
  document.getElementById("btn-next-question").disabled = true;
  document.getElementById("btn-delete").disabled = true;
}

// Affichage de la question audio de la situation courante (Étape 5)
function renderQuestionForCurrentSituation() {
  const sit = orderedSituations[currentSituationIdx];

  document.getElementById("question-title").textContent =
    sit.questionTitle || `Votre analyse — ${sit.title}`;
  document.getElementById("question-prompt").textContent = sit.questionPrompt;

  resetRecording();
  document.getElementById("btn-record").disabled = false;
  document.getElementById("btn-stop").disabled = true;

  const isLastSituation = currentSituationIdx === orderedSituations.length - 1;
  const btnNext = document.getElementById("btn-next-question");
  btnNext.disabled = true;
  btnNext.textContent = isLastSituation ? "Terminer et envoyer" : "Situation suivante";
}

// Contrôles Audio (MediaRecorder)
document.getElementById("btn-record").addEventListener("click", async () => {
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (err) {
    console.error("getUserMedia :", err);
    alert("Impossible d'accéder au microphone. Vérifiez les autorisations de votre navigateur.");
    return;
  }

  // Vérifie que le micro transmet bien un flux
  const track = stream.getAudioTracks()[0];
  if (!track || track.muted || track.readyState !== "live") {
    stream.getTracks().forEach(t => t.stop());
    alert("Le micro ne transmet aucun son. Vérifiez qu'il est autorisé et non coupé, puis réessayez.");
    return;
  }

  // Efface tout enregistrement précédent avant de recommencer
  resetRecording();

  // Interface prête AVANT de démarrer
  document.getElementById("btn-record").disabled = true;
  document.getElementById("btn-stop").disabled = false;
  document.getElementById("btn-delete").disabled = true;
  document.getElementById("btn-next-question").disabled = true;

  try {
    audioChunks = [];
    // Débit léger (32 kbps) idéal pour stockage direct dans Realtime Database
    mediaRecorder = new MediaRecorder(stream, { audioBitsPerSecond: 32000 });

    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) audioChunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || "audio/webm" });
      console.log("Audio :", blob.size, "octets,", blob.type);

      if (blob.size < 1000) {
        alert("L'enregistrement semble vide. Vérifiez votre micro puis recommencez.");
        resetRecording();
        document.getElementById("btn-record").disabled = false;
        return;
      }

      const preview = document.getElementById("audio-preview");
      preview.src = URL.createObjectURL(blob);
      preview.style.display = "block";
      document.getElementById("btn-delete").disabled = false;

      // Conversion en Base64 pour Firebase Realtime Database
      const reader = new FileReader();
      reader.onloadend = () => {
        currentAudioBase64 = reader.result;
        document.getElementById("btn-next-question").disabled = false;
      };
      reader.readAsDataURL(blob);
    };

    mediaRecorder.onerror = (e) => console.error("MediaRecorder :", e);

    mediaRecorder.start();
    startTimer();
    document.getElementById("rec-status").textContent = "Enregistrement en cours...";
    document.getElementById("rec-status").classList.add("recording");
  } catch (err) {
    console.error("Erreur après ouverture du micro :", err);
    stream.getTracks().forEach(t => t.stop());
    document.getElementById("btn-record").disabled = false;
    document.getElementById("btn-stop").disabled = true;
    alert("L'enregistrement n'a pas pu démarrer : " + err.message);
  }
});

document.getElementById("btn-stop").addEventListener("click", () => {
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.stop();
    stopTimer();
    document.getElementById("rec-status").textContent = "Enregistrement terminé (vous pouvez réécouter, effacer ou recommencer)";
    document.getElementById("rec-status").classList.remove("recording");
    document.getElementById("btn-record").disabled = false;
    document.getElementById("btn-stop").disabled = true;
  }
});

// Bouton Effacer
document.getElementById("btn-delete").addEventListener("click", () => {
  if (mediaRecorder && mediaRecorder.state === "recording") return;
  resetRecording();
  document.getElementById("btn-record").disabled = false;
  document.getElementById("btn-stop").disabled = true;
});

document.getElementById("btn-next-question").addEventListener("click", async () => {
  const sit = orderedSituations[currentSituationIdx];

  sessionData.audioResponses[sit.id] = {
    situation_id: sit.id,
    situation_title: sit.title,
    presentation_order: currentSituationIdx + 1,
    question: sit.questionPrompt,
    duration_sec: secondsElapsed,
    audio_data_url: currentAudioBase64
  };

  if (currentSituationIdx < orderedSituations.length - 1) {
    currentSituationIdx++;
    goToStep(4);
  } else {
    const btn = document.getElementById("btn-next-question");
    btn.disabled = true;
    btn.textContent = "Envoi en cours...";
    const ok = await saveToFirebase();
    if (ok) {
      goToStep(6);
    } else {
      alert("L'envoi a échoué. Vérifiez votre connexion puis réessayez.");
      btn.disabled = false;
      btn.textContent = "Terminer et envoyer";
    }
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
      personal_code: sessionData.personalCode,
      situation_order: sessionData.situationOrder,
      responses: sessionData.audioResponses,
      submitted_at: firebase.database.ServerValue.TIMESTAMP,
      user_agent: navigator.userAgent
    };

    // 1. Sauvegarde complète (code anonyme + ordre + audio)
    await db.ref(`participants/${sessionData.participantId}`).set(payload);

    // 2. Index léger pour le suivi par code personnel
    await db.ref(`participants_index/${sessionData.participantId}`).set({
      personal_code: sessionData.personalCode,
      submitted_at: firebase.database.ServerValue.TIMESTAMP
    });

    indicator.textContent = "Enregistrement confirmé.";
    indicator.style.background = "#dcfce7";
    indicator.style.color = "#166534";
    return true;
  } catch (error) {
    console.error(error);
    indicator.textContent = "Erreur lors de la sauvegarde : " + error.message;
    indicator.style.background = "#fee2e2";
    indicator.style.color = "#991b1b";
    return false;
  }
}

// Vue de suivi des participants avec lecteur audio (?admin=1)
async function loadAdminView() {
  document.querySelectorAll(".step").forEach(el => el.classList.remove("active"));
  document.getElementById("step-admin").classList.add("active");
  document.querySelector(".progress-bar").style.display = "none";

  await firebase.auth().signInAnonymously();
  const listEl = document.getElementById("participants-list");

  db.ref("participants").on("value", (snap) => {
    const data = snap.val();
    if (!data) {
      listEl.innerHTML = "<p>Aucun participant enregistré pour le moment.</p>";
      return;
    }

    listEl.innerHTML = Object.entries(data).map(([id, p]) => {
      const code = p.personal_code || "Code non renseigné";
      const date = p.submitted_at
        ? new Date(p.submitted_at).toLocaleString("fr-FR")
        : "Date inconnue";

      const responsesHtml = Object.entries(p.responses || {}).map(([sId, r]) => {
        const orderBadge = r.presentation_order ? ` [Ordre #${r.presentation_order}]` : "";
        const dur = typeof r.duration_sec === "number" ? ` (${r.duration_sec}s)` : "";
        const player = r.audio_data_url
          ? `<audio controls preload="none" src="${r.audio_data_url}" style="width:100%; margin-top:6px;"></audio>`
          : "<em>Pas d'audio</em>";

        return `
          <div style="margin-top:10px; padding-top:8px; border-top:1px solid #e2e8f0;">
            <div><strong>${r.situation_title || sId}</strong>${orderBadge}${dur} : ${r.question || ""}</div>
            ${player}
          </div>
        `;
      }).join("");

      return `
        <div class="participant-item">
          <strong>Code : ${code}</strong>
          <span style="color:#64748b; font-size:0.85rem;">(${id})</span><br/>
          <small>Participé le : ${date}</small>
          ${responsesHtml}
        </div>
      `;
    }).join("");
  });
}
