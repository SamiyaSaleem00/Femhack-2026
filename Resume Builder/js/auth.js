// Signup
function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  document.getElementById('goToSignup').addEventListener('click', () => {
    loginForm.classList.remove('active');
    signupForm.classList.add('active');
  });

  document.getElementById('goToLogin').addEventListener('click', () => {
    signupForm.classList.remove('active');
    loginForm.classList.add('active');
  });

  // document.getElementById('signupBtn').addEventListener('click', (e) => {
  //   e.preventDefault();
  //   firebase.auth().createUserWithEmailAndPassword(email, password)
  //     .then(() => {
  //       // alert("Signup successful!");
  //       console.log("Signup successful!");
  //       // window.location.href = "./login.html"; 
  //     })
  //     .catch(err => alert(err.message))
  //   });

  //   document.getElementById('loginBtn').addEventListener('click', (e) => {
  //     e.preventDefault();
  //     firebase.auth().signInWithEmailAndPassword(email, password)
  //       .then(() => {
  //         window.location.href = "./dashboard.html"; 
  //       })
  //       .catch(err => alert(err.message));
  //   });


  firebase.auth().createUserWithEmailAndPassword(email, password)
    .then(() => {
      alert("Signup successful!");
      window.location.href = "./login.html"; // ✅ redirect after signup
    })
    .catch(err => alert(err.message));
 }

// Login
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  firebase.auth().signInWithEmailAndPassword(email, password)
    .then(() => {
      window.location.href = "./dashboard.html"; // ✅ redirect after login
    })
    .catch(err => alert(err.message));
}

// Logout
function logout() {
  firebase.auth().signOut().then(() => {
    window.location.href = "./login.html";
  });
}
