
// form.addEventListener("submit", (e) => {
//   e.preventDefault();

//   const data = {
//     title: document.getElementById("title").value,
//     personalInfo: {
//       name: document.getElementById("name").value,
//       email: document.getElementById("email").value,
//       phone: document.getElementById("phone").value
//     },
//     profileSummary: document.getElementById("summary").value,
//     skills: document.getElementById("skills").value.split(",").map(s => s.trim()),
//     education: document.getElementById("education").value.split(",").map(e => {
//       const parts = e.split("|");
//       return { degree: parts[0], institution: parts[1], year: parts[2] };
//     }),
//     experience: document.getElementById("experience").value.split(",").map(e => {
//       const parts = e.split("|");
//       return { job: parts[0], company: parts[1], duration: parts[2] };
//     }),
//     projects: document.getElementById("projects").value.split(",").map(p => {
//       const parts = p.split("|");
//       return { title: parts[0], description: parts[1] };
//     }),
//     languages: document.getElementById("languages").value.split(",").map(l => l.trim()),
//     template: document.getElementById("template").value,
//     userId: user.uid,
//     createdAt: firebase.firestore.FieldValue.serverTimestamp()
//   };

//   if (resumeId) {
//     db.collection("resumes").doc(resumeId).update(data).then(() => {
//       alert("Resume updated!");
//       localStorage.removeItem("resumeId");
//       window.location.href = "dashboard.html";
//     });
//   } else {
//     db.collection("resumes").add(data).then(() => {
//       alert("Resume added!");
//       window.location.href = "dashboard.html";
//     });
//   }
// });










// // Containers
// const educationContainer = document.getElementById("educationContainer");
// const experienceContainer = document.getElementById("experienceContainer");
// const projectsContainer = document.getElementById("projectsContainer");
// const skillsContainer = document.getElementById("skillsContainer");
// const languagesContainer = document.getElementById("languagesContainer");

// let skills = [];
// let languages = [];

// // Add Education
// function addEducation(data = {}) {
//   const div = document.createElement("div");
//   div.className = "mb-2";
//   div.innerHTML = `
//     <div class="d-flex gap-2">
//       <input type="text" class="form-control" placeholder="Degree" value="${data.degree || ''}">
//       <input type="text" class="form-control" placeholder="Institution" value="${data.institution || ''}">
//       <input type="text" class="form-control" placeholder="Year" value="${data.year || ''}">
//       <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove()">x</button>
//     </div>`;
//   educationContainer.appendChild(div);
// }

// // Add Work
// function addExperience(data = {}) {
//   const div = document.createElement("div");
//   div.className = "mb-2";
//   div.innerHTML = `
//     <div class="d-flex gap-2">
//       <input type="text" class="form-control" placeholder="Job Title" value="${data.job || ''}">
//       <input type="text" class="form-control" placeholder="Company" value="${data.company || ''}">
//       <input type="text" class="form-control" placeholder="Duration" value="${data.duration || ''}">
//       <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove()">x</button>
//     </div>`;
//   experienceContainer.appendChild(div);
// }

// // Add Project
// function addProject(data = {}) {
//   const div = document.createElement("div");
//   div.className = "mb-2";
//   div.innerHTML = `
//     <div class="d-flex gap-2">
//       <input type="text" class="form-control" placeholder="Project/Cert Title" value="${data.title || ''}">
//       <input type="text" class="form-control" placeholder="Description" value="${data.description || ''}">
//       <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove()">x</button>
//     </div>`;
//   projectsContainer.appendChild(div);
// }

// // Add Skill
// document.getElementById("skillInput").addEventListener("keypress", (e) => {
//   if (e.key === "Enter" && e.target.value.trim() !== "") {
//     e.preventDefault();
//     skills.push(e.target.value.trim());
//     const span = document.createElement("span");
//     span.className = "badge bg-primary";
//     span.textContent = e.target.value.trim();
//     span.onclick = () => { skillsContainer.removeChild(span); skills = skills.filter(s => s !== span.textContent); };
//     skillsContainer.appendChild(span);
//     e.target.value = "";
//   }
// });

// // Add Language
// document.getElementById("languageInput").addEventListener("keypress", (e) => {
//   if (e.key === "Enter" && e.target.value.trim() !== "") {
//     e.preventDefault();
//     languages.push(e.target.value.trim());
//     const span = document.createElement("span");
//     span.className = "badge bg-secondary";
//     span.textContent = e.target.value.trim();
//     span.onclick = () => { languagesContainer.removeChild(span); languages = languages.filter(l => l !== span.textContent); };
//     languagesContainer.appendChild(span);
//     e.target.value = "";
//   }
// });







// // Collect Education
// const education = Array.from(educationContainer.children).map(div => {
//   const inputs = div.querySelectorAll("input");
//   return {
//     degree: inputs[0].value,
//     institution: inputs[1].value,
//     year: inputs[2].value
//   };
// });

// // Collect Work Experience
// const experience = Array.from(experienceContainer.children).map(div => {
//   const inputs = div.querySelectorAll("input");
//   return {
//     job: inputs[0].value,
//     company: inputs[1].value,
//     duration: inputs[2].value
//   };
// });

// // Collect Projects
// const projects = Array.from(projectsContainer.children).map(div => {
//   const inputs = div.querySelectorAll("input");
//   return {
//     title: inputs[0].value,
//     description: inputs[1].value
//   };
// });



// const data = {
//   title: document.getElementById("title").value,
//   personalInfo: {
//     name: document.getElementById("name").value,
//     email: document.getElementById("email").value,
//     phone: document.getElementById("phone").value
//   },
//   profileSummary: document.getElementById("summary").value,
//   education: education,
//   experience: experience,
//   projects: projects,
//   skills: skills,       // global array from dynamic skills badges
//   languages: languages, // global array from dynamic languages badges
//   template: document.getElementById("template").value,
//   userId: user.uid,
//   createdAt: firebase.firestore.FieldValue.serverTimestamp()
// };

// // Save to Firebase
// if (resumeId) {
//   db.collection("resumes").doc(resumeId).update(data).then(() => {
//     alert("Resume updated!");
//     localStorage.removeItem("resumeId");
//     window.location.href = "dashboard.html";
//   });
// } else {
//   db.collection("resumes").add(data).then(() => {
//     alert("Resume added!");
//     window.location.href = "dashboard.html";
//   });
// }








// const educationContainer = document.getElementById("educationContainer");
// const experienceContainer = document.getElementById("experienceContainer");
// const projectsContainer = document.getElementById("projectsContainer");
// const skillsContainer = document.getElementById("skillsContainer");
// const languagesContainer = document.getElementById("languagesContainer");

// let skills = [];
// let languages = [];

// function addEducation() {
//   educationContainer.innerHTML += `
//     <div class="dynamic-row row">
//       <div class="col-md-4 mb-2"><input class="form-control" placeholder="Degree"></div>
//       <div class="col-md-4 mb-2"><input class="form-control" placeholder="Institute"></div>
//       <div class="col-md-3 mb-2"><input class="form-control" placeholder="Year"></div>
//       <div class="col-md-1">
//         <button class="btn btn-danger btn-sm"
//           onclick="this.parentElement.parentElement.remove()">×</button>
//       </div>
//     </div>`;
// }

// function addExperience() {
//   experienceContainer.innerHTML += `
//     <div class="dynamic-row row">
//       <div class="col-md-4 mb-2"><input class="form-control" placeholder="Job Title"></div>
//       <div class="col-md-4 mb-2"><input class="form-control" placeholder="Company"></div>
//       <div class="col-md-3 mb-2"><input class="form-control" placeholder="Duration"></div>
//       <div class="col-md-1">
//         <button class="btn btn-danger btn-sm"
//           onclick="this.parentElement.parentElement.remove()">×</button>
//       </div>
//     </div>`;
// }

// function addProject() {
//   projectsContainer.innerHTML += `
//     <div class="dynamic-row row">
//       <div class="col-md-4 mb-2"><input class="form-control" placeholder="Title"></div>
//       <div class="col-md-7 mb-2"><input class="form-control" placeholder="Description"></div>
//       <div class="col-md-1">
//         <button class="btn btn-danger btn-sm"
//           onclick="this.parentElement.parentElement.remove()">×</button>
//       </div>
//     </div>`;
// }

// /* Skills */
// skillInput.addEventListener("keydown", e => {
//   if (e.key === "Enter" && e.target.value) {
//     e.preventDefault();
//     const v = e.target.value;
//     skills.push(v);
//     skillsContainer.innerHTML +=
//       `<span class="badge-skill"
//         onclick="this.remove()">${v}</span>`;
//     e.target.value = "";
//   }
// });

// /* Languages */
// languageInput.addEventListener("keydown", e => {
//   if (e.key === "Enter" && e.target.value) {
//     e.preventDefault();
//     const v = e.target.value;
//     languages.push(v);
//     languagesContainer.innerHTML +=
//       `<span class="badge-skill bg-secondary"
//         onclick="this.remove()">${v}</span>`;
//     e.target.value = "";
//   }
// });









let resumeId = null; // For edit mode
let skills = [];
let languages = [];

function addSkill() {
  const val = document.getElementById("skillInput").value;
  if(val) {
    skills.push(val);
    renderSkills();
    document.getElementById("skillInput").value = "";
  }
}

function renderSkills() {
  const container = document.getElementById("skillContainer");
  container.innerHTML = skills.map(s => `<span class="badge-skill">${s}</span>`).join("");
}

// Save Resume
function saveResume() {
  const resumeData = {
    personalInfo: {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value
    },
    education: [], // same logic for dynamic education rows
    experience: [], // same logic
    skills,
    languages,
    profileSummary: document.getElementById("summary").value,
    template: document.querySelector('input[name="template"]:checked').value,
    createdAt: new Date().toLocaleDateString()
  };

  if(resumeId) {
    db.collection("resumes").doc(resumeId).update(resumeData)
      .then(() => window.location.href = `preview.html?id=${resumeId}`);
  } else {
    db.collection("resumes").add(resumeData)
      .then(docRef => window.location.href = `preview.html?id=${docRef.id}`); // ✅ redirect to preview PDF
  }
}

