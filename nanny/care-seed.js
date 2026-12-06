// TEMPORARY one-time seed. On the admin's next sign-in the app copies this into
// Firestore (facilities/grscorp.careProfile). This file is then deleted.
const CARE_SEED = {
 "profile": {
  "childName": "Azlan",
  "childRoomId": "azlans-room",
  "clMeds": [
   {
    "name": "Famotidine 20 MG",
    "label": "🛡️ Famotidine 20 MG",
    "danger": false
   },
   {
    "name": "Pantoprazole 40 MG",
    "label": "🌅 Pantoprazole 40 MG",
    "danger": false
   },
   {
    "name": "Creon 24,000 (pancrelipase)",
    "label": "🧪 Creon 24,000",
    "danger": false
   },
   {
    "name": "cloNIDine HCl 0.1 MG",
    "label": "🌙 cloNIDine (bedtime)",
    "danger": false
   },
   {
    "name": "diazePAM 20 MG rectal (Diastat)",
    "label": "🚨 diazePAM (seizure)",
    "danger": true
   },
   {
    "name": "Ondansetron 4 MG (Zofran)",
    "label": "🤢 Zofran/Ondansetron",
    "danger": false
   },
   {
    "name": "Miralax 17g (PEG 3350)",
    "label": "💩 Miralax",
    "danger": false
   },
   {
    "name": "Vraylar 1.5 MG",
    "label": "✨ Vraylar 1.5 MG",
    "danger": false
   },
   {
    "name": "Vraylar 0.5 MG",
    "label": "✨ Vraylar 0.5 MG",
    "danger": false
   },
   {
    "name": "Magnesium 400 MG",
    "label": "🧲 Magnesium 400 MG",
    "danger": false
   },
   {
    "name": "Krill Oil",
    "label": "🐟 Krill Oil",
    "danger": false
   },
   {
    "name": "Fiber Sup",
    "label": "🌾 Fiber Sup",
    "danger": false
   },
   {
    "name": "Vitamin D",
    "label": "🌞 Vitamin D",
    "danger": false
   }
  ],
  "medRefHtml": "<div style=\"font-size:0.83rem;line-height:1.7\">\n            <div style=\"font-size:0.75rem;color:var(--yellow);font-weight:600;margin-bottom:10px;text-transform:uppercase;letter-spacing:0.04em\">📋 Discharge Medication List — Albany Med, Nov 8 2026</div>\n            <div class=\"cl-med-row\">\n              <span class=\"cl-med-name\">🛡️ Famotidine 20 MG (Pepcid)</span>\n              <span class=\"cl-med-sig\">1 tablet by mouth <strong>twice daily</strong></span>\n            </div>\n            <div class=\"cl-med-row\">\n              <span class=\"cl-med-name\">🌅 Pantoprazole 40 MG (Protonix)</span>\n              <span class=\"cl-med-sig\">1 tablet <strong>every morning</strong> — <span style=\"color:var(--coral)\">do NOT crush, chew, or split</span> · <em>Start Nov 9</em></span>\n            </div>\n            <div class=\"cl-med-row\">\n              <span class=\"cl-med-name\">🧪 Creon 24,000 (pancrelipase)</span>\n              <span class=\"cl-med-sig\"><strong>With every meal &amp; snack</strong> (up to 4×/day) · do NOT crush or chew</span>\n            </div>\n            <div class=\"cl-med-row\">\n              <span class=\"cl-med-name\">🌙 cloNIDine ER 0.1 MG (Kapvay)</span>\n              <span class=\"cl-med-sig\">1 tablet by mouth <strong>twice daily</strong> (sustained-release 12 hr)</span>\n            </div>\n            <div class=\"cl-med-row\">\n              <span class=\"cl-med-name\">🌙 cloNIDine HCl 0.1 MG (Catapres)</span>\n              <span class=\"cl-med-sig\">1 tablet by mouth <strong>daily at bedtime</strong></span>\n            </div>\n            <div class=\"cl-med-row\">\n              <span class=\"cl-med-name\">🌙 cloNIDine HCl 0.05 MG</span>\n              <span class=\"cl-med-sig\">1 tablet by mouth <strong>as needed</strong> for agitation (up to 2×/day)</span>\n            </div>\n            <div class=\"cl-med-row\" style=\"background:rgba(255,82,82,0.1);border-radius:6px;padding:5px 8px;margin:4px 0\">\n              <span class=\"cl-med-name\">🚨 diazePAM 20 MG rectal kit (Diastat)</span>\n              <span class=\"cl-med-sig\"><strong style=\"color:var(--coral)\">Give 12.5 mg for seizure lasting &gt;5 min — CALL 911 immediately</strong></span>\n            </div>\n            <div class=\"cl-med-row\">\n              <span class=\"cl-med-name\">🤢 Ondansetron 4 MG/5 mL (Zofran)</span>\n              <span class=\"cl-med-sig\">5 mL by mouth every 8 hrs <strong>as needed</strong> for nausea/vomiting — up to 7 days</span>\n            </div>\n            <div class=\"cl-med-row\">\n              <span class=\"cl-med-name\">💩 Miralax 17g (PEG 3350)</span>\n              <span class=\"cl-med-sig\">17 g by mouth <strong>as needed</strong> if no BM &gt;24 hrs — up to 3 days</span>\n            </div>\n            <div class=\"cl-med-row\">\n              <span class=\"cl-med-name\">✨ Vraylar 1.5 MG (Cariprazine)</span>\n              <span class=\"cl-med-sig\">1 capsule by mouth <strong>once daily</strong> (morning)</span>\n            </div>\n            <div class=\"cl-med-row\">\n              <span class=\"cl-med-name\">✨ Vraylar 0.5 MG (Cariprazine)</span>\n              <span class=\"cl-med-sig\">1 capsule by mouth <strong>daily at bedtime</strong></span>\n            </div>\n          </div>",
  "warningsHtml": "<div style=\"font-size:0.8rem;font-weight:600;color:var(--yellow);margin-bottom:8px\">📞 Call care team if any of these:</div>\n          <ul class=\"cl-warn-list\">\n            <li>🌡️ Fever 100.4°F (38°C) or higher</li>\n            <li>🫄 Belly pain getting worse or coming back</li>\n            <li>🤢 Nausea, vomiting, or unable to tolerate feeds</li>\n            <li>🔴 Redness, swelling, warmth, pus, bad smell, or bleeding at G-tube site — or formula leaking around tube</li>\n            <li>🔧 G-tube clogged after flushing, or tube moves in/out more than usual</li>\n            <li>💩 Greasy, oily, pale, or very bad-smelling stools — or more diarrhea than usual, or constipation &gt;48 hrs</li>\n            <li>🩸 Signs of high blood sugar: very thirsty, peeing much more than usual, waking at night to pee, tiredness, or weight loss</li>\n            <li>🟡 Yellow skin or eyes, dark urine</li>\n          </ul>\n          <div style=\"font-size:0.8rem;font-weight:600;color:var(--coral);margin:12px 0 8px\">🚨 Go to ER or call 911 if:</div>\n          <ul class=\"cl-warn-list\">\n            <li>🫄 Severe belly pain or a hard, swollen belly</li>\n            <li>🩸 Vomiting blood or green fluid — or black/bloody stools</li>\n            <li>💨 Trouble breathing, fast heartbeat, fainting, or confusion</li>\n            <li>💧 Signs of dehydration: no pee for 8+ hours, very dry mouth, no tears, very sleepy</li>\n            <li style=\"font-weight:600;color:var(--coral)\">🔧 G-tube comes out — go to ER right away</li>\n            <li>🍬 Fruity breath, deep fast breathing, or vomiting along with high blood sugar</li>\n          </ul>\n          <div style=\"font-size:0.8rem;font-weight:600;color:var(--blue);margin:12px 0 8px\">📋 G-tube care reminders:</div>\n          <ul class=\"cl-warn-list\" style=\"border-left-color:rgba(41,121,255,0.4)\">\n            <li>Avoid placing gauze underneath the bumper</li>\n            <li>Do NOT deflate balloon or exchange G-tube until 6 weeks post-op</li>\n          </ul>\n          <div style=\"font-size:0.8rem;font-weight:600;color:var(--mint);margin:12px 0 8px\">📞 Emergency contacts:</div>\n          <ul class=\"cl-warn-list\" style=\"border-left-color:rgba(0,229,160,0.4)\">\n            <li>AMC Endocrinology: <strong>518-489-4704</strong></li>\n            <li>AMC Pediatric Gastroenterology: <strong>(518) 262-8831</strong></li>\n            <li>AMC Pediatric Surgery: <strong>(518) 262-5831</strong></li>\n            <li>⏰ Call pediatrician within 1–2 days · Endocrinology in 2–3 days · Surgery follow-up in 10 days</li>\n          </ul>",
  "voiceMeds": [
   {
    "keys": [
     "clonidine",
     "clonodine",
     "clono",
     "clonadin"
    ],
    "name": "Clonodine HCL ER .1 MG",
    "icon": "🌙"
   },
   {
    "keys": [
     "vraylar",
     "vralar",
     "vrarlay",
     "braylar"
    ],
    "name": "Vraylar 2 MG Cap",
    "icon": "✨"
   }
  ],
  "aiNotes": "CHILD'S NAME: Azlan\n\nABOUT AZLAN:\n- Child with autism spectrum disorder and special needs\n- Requires constant supervision — never leave unsupervised\n- Uses positive behavioral support; stay calm and consistent\n- Communication: verbal ability varies; use simple, clear language\n- Medications given daily (log every dose in the app):\n    • Magnesium 400 MG\n    • Clonodine HCL ER .1 MG\n    • Vraylar 2 MG Cap\n    • Krill Oil\n    • Fiber Supplement\n    • Vitamin D\n- SIB (Self-Injurious Behavior): if Azlan hurts himself, stay calm, protect him from harm, do not restrain unless trained — log type (Minor/Major) and duration in the app\n- Tantrums/Meltdowns: give space if safe, reduce stimulation, do not raise your voice\n- Elopement risk: always keep doors secured; log immediately if Azlan tries to leave\n\nHOUSE (upstairs room names): Azlan's Room, Azlan's Bathroom, Asad's Room, Asad's Bathroom, Hallways, Pet Care\n"
 },
 "careSettings": {
  "weightKg": 56.6,
  "heightCm": 150,
  "calorieGoal": 1800,
  "proteinGoalG": 54,
  "fluidGoalML": null,
  "maxBolusMl": 300,
  "minFormulaML": null,
  "feedingAccess": "PEG",
  "sodiumLimitMg": 1800,
  "feedRateMlHr": 150,
  "feedIntervalHrs": 4
 }
};
