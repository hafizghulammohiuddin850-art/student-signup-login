import { firebaseConfig } from "./firebase_config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, signOut } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
// console.log(auth);

 const email = document.getElementById("email")
 const password = document.getElementById("password")
const login =  document.getElementById("login")
const google = document.getElementById("google")


google.addEventListener("click" , async function() {

try{
   const provider =  new GoogleAuthProvider()
   await signInWithPopup(auth, provider)
   window.location.href = "./welcome.html"
}

catch(e){ 

   console.log(e.code)
   if (e.code == "auth/popup-closed-by-user") return
   alert("Google login nahi ho saka")
}
   
})




 login.addEventListener("click" , async function() {
    //  const provider = new GoogleAuthProvider 

    const cleanEmail = email.value.trim()

    try{ 

       if (cleanEmail == "") {
          alert("plz enter email here")
          return
       }
       if (password.value == "") {
          alert("plz enter password")
          return
       }
      
       const loginStep = await signInWithEmailAndPassword(auth, cleanEmail, password.value)
       console.log(password.value);
       


       if (loginStep.user.emailVerified) {
          alert(`verified`)
          window.location.href = "./welcome.html"
       } else {
          alert(`pehle email verify  kro `)
          await signOut(auth)
          return
       }
      

 
 
    }
    catch(error){
      console.log(error.code);
       if (error.code == "auth/invalid-credential") {
          alert("Email ya password galat hai")
       } else{
         alert("login nh hoska again try")
       }
      
    }
      
    
    

     
 })
