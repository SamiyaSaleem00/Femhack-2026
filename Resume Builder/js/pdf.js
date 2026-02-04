

// function loadPreview(id) {
//   db.collection("resumes").doc(id).get().then(doc => {
//     if (doc.exists) {
//       const r = doc.data();
//       let html = `
//         <h2>${r.personalInfo.name}</h2>
//         <p>${r.personalInfo.email} | ${r.personalInfo.phone}</p>
//         <h4>Profile Summary</h4>
//         <p>${r.profileSummary}</p>
//         <h4>Skills</h4>
//         <p>${r.skills.join(", ")}</p>
        
//         <h4>Education</h4>
//         <ul>${r.education.map(e => `<li>${e.degree} | ${e.institution} | ${e.year}</li>`).join("")}</ul>
        
//         <h4>Work Experience</h4>
//         <ul>${r.experience.map(w => `<li>${w.job} | ${w.company} | ${w.duration}</li>`).join("")}</ul>
        
//         <h4>Projects / Certifications</h4>
//         <ul>${r.projects.map(p => `<li>${p.title} | ${p.description}</li>`).join("")}</ul>
        
//         <h4>Languages</h4>
//         <p>${r.languages.join(", ")}</p>
//       `;
//       document.getElementById("resumePreview").innerHTML = html;
//     }
//   });
// }













// const preview = document.getElementById("resumePreview");
// const params = new URLSearchParams(window.location.search);
// const resumeId = params.get("id");

// firebase.auth().onAuthStateChanged(user => {
//   if (!user) {
//     window.location.href = "login.html";
//     return;
//   }

//   db.collection("resumes").doc(resumeId).get().then(doc => {
//     if (!doc.exists) return;
//     renderResume(doc.data());
//   });
// });

// /* TEMPLATE SWITCH */
// function renderResume(r) {
//   if (r.template === "template2") {
//     renderTemplate2(r);
//   } else {
//     renderTemplate1(r);
//   }
// }

// /* ================= TEMPLATE 1 ================= */
// function renderTemplate1(r) {
//   preview.className = "resume-paper template1 p-4";

//   preview.innerHTML = `
//     <div class="resume-header mb-3">
//       <h2>${r.personalInfo.name}</h2>
//       <p>${r.personalInfo.email} • ${r.personalInfo.phone}</p>
//     </div>

//     ${section("Profile Summary", `<p>${r.profileSummary || ""}</p>`)}

//     ${section("Education", r.education.map(e => `
//       <div>
//         <strong>${e.degree}</strong><br>
//         <span class="item-meta">${e.institution} • ${e.year}</span>
//       </div>
//     `).join(""))}

//     ${section("Experience", r.experience.map(e => `
//       <div>
//         <strong>${e.job}</strong><br>
//         <span class="item-meta">${e.company} • ${e.duration}</span>
//       </div>
//     `).join(""))}

//     ${section("Projects", r.projects.map(p => `
//       <div>
//         <strong>${p.title}</strong><br>
//         <span class="item-meta">${p.description}</span>
//       </div>
//     `).join(""))}

//     ${section("Skills", (r.skills || []).map(s =>
//       `<span class="resume-skill">${s}</span>`
//     ).join(""))}

//     ${section("Languages", (r.languages || []).join(", "))}
//   `;
// }

// /* ================= TEMPLATE 2 ================= */
// function renderTemplate2(r) {
//   preview.className = "resume-paper template2";

//   preview.innerHTML = `
//     <div class="template2-layout">

//       <div class="template2-sidebar">
//         <h3>${r.personalInfo.name}</h3>
//         <p>${r.personalInfo.email}<br>${r.personalInfo.phone}</p>

//         <h4>Skills</h4>
//         ${(r.skills || []).map(s =>
//           `<span class="template2-skill">${s}</span>`
//         ).join("")}

//         <h4>Languages</h4>
//         ${(r.languages || []).map(l => `<div>${l}</div>`).join("")}
//       </div>

//       <div class="template2-main">
//         ${section("Profile", `<p>${r.profileSummary || ""}</p>`)}

//         ${section("Education", r.education.map(e => `
//           <div>
//             <strong>${e.degree}</strong><br>
//             <span class="item-meta">${e.institution} • ${e.year}</span>
//           </div>
//         `).join(""))}

//         ${section("Experience", r.experience.map(e => `
//           <div>
//             <strong>${e.job}</strong><br>
//             <span class="item-meta">${e.company} • ${e.duration}</span>
//           </div>
//         `).join(""))}

//         ${section("Projects", r.projects.map(p => `
//           <div>
//             <strong>${p.title}</strong><br>
//             <span class="item-meta">${p.description}</span>
//           </div>
//         `).join(""))}
//       </div>

//     </div>
//   `;
// }

// /* SECTION HELPER */
// function section(title, content) {
//   return `
//     <div class="resume-section">
//       <h5 class="section-title">${title}</h5>
//       ${content}
//     </div>
//   `;
// }

// /* PDF */
// function downloadPDF() {
//   window.print();
// }







const preview = document.getElementById("resumePreview");
const params = new URLSearchParams(window.location.search);
const resumeId = params.get("id");

firebase.auth().onAuthStateChanged(user => {
  if(!user) window.location.href = "login.html";

  db.collection("resumes").doc(resumeId).get().then(doc => {
    if(!doc.exists) return;
    renderResume(doc.data());
  });
});

function renderResume(r) {
  if(r.template === "template2") renderTemplate2(r);
  else renderTemplate1(r);
}

function downloadPDF() {
  window.print(); // simple PDF
}

