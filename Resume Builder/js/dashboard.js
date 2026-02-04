
firebase.auth().onAuthStateChanged(user => {
  if(!user) window.location.href = "login.html";

  db.collection("resumes").where("userId", "==", user.uid).get()
    .then(snapshot => {
      const container = document.getElementById("resumeList");
      container.innerHTML = snapshot.docs.map(doc => {
        const r = doc.data();
        return `
        <div class="resume-card">
          <div class="resume-title">${r.personalInfo.name}</div>
          <div class="resume-meta">${r.createdAt}</div>
          <div>
            <button class="btn btn-primary" onclick="previewResume('${doc.id}')">Preview</button>
            <button class="btn btn-success" onclick="editResume('${doc.id}')">Edit</button>
            <button class="btn btn-danger" onclick="deleteResume('${doc.id}')">Delete</button>
          </div>
        </div>`;
      }).join("");
    });
});

function previewResume(id) {
  window.location.href = `preview.html?id=${id}`;
}

function editResume(id) {
  window.location.href = `resume-form.html?id=${id}`;
}

function deleteResume(id) {
  if(confirm("Are you sure?")) {
    db.collection("resumes").doc(id).delete()
      .then(() => location.reload());
  }
}
