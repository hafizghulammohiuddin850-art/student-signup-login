import {firebaseConfig} from "./firebase_config.js" ;
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAuth, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";


 const app = initializeApp(firebaseConfig)
  const auth = getAuth(app)
const resetBtn = document.getElementById("resetBtn")
const email = document.getElementById("email")
resetBtn.addEventListener("click" , async()=>{
    const cleanEmail = email.value.trim()

    if (cleanEmail == "") { return alert("enter your  email address") }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        alert("Sahi email likho, jaise name@gmail.com")
        return
      
    }

    try { await sendPasswordResetEmail(auth, cleanEmail) 
        alert("Agar yeh email registered hai to reset link bhej di gayi hai")
        email.value = ""
    }


     catch(error){
        console.log(error.code);
        
        if (error.code == "auth/invalid-email"){
            alert("Sahi email likho")
          
        } 
        else{
            alert("Reset email nahi bhej saka, dobara koshish karo")
        }
     }
    
})
