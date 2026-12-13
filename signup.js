import {firebaseConfig} from "./firebase_config.js" ;
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, sendEmailVerification, signOut } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

 const app = initializeApp(firebaseConfig)
  const auth = getAuth(app)
 
  // console.log(auth);
const db = getFirestore(app);


const cloudName = "kb2ec9fs"
const uploadPreset = "studentProfile" 

const usname = document.getElementById("usname")
const email = document.getElementById("email");
const password = document.getElementById("password");
const dob = document.getElementById("dob");
const cnic = document.getElementById("cnic");
const image = document.getElementById("image");
const course = document.getElementById("course");
const duration = document.getElementById("duration")
const signup = document.getElementById("signup");
const imageView = document.getElementById("imageView")
let selectedFile;
 signup.addEventListener('click', async ()=>{
  //  console.log(usname.value, email.value, password.value, dob.value, cnic.value, image.files[0], course.value, duration.value);

   if (usname.value.trim() == "") { alert(" plz enter your name")
     return 
    }
     if (email.value.trim() == "") { return  alert("enter your  email address")}
   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())){
     alert("Sahi email likho, jaise name@gmail.com")
     return
   }
     if (password.value.length < 8 ) { return  alert("at least 8 character should be here")}
     if (!/[A-Z]/.test(password.value)) { return  alert("one uppercase at least")}
     if (!/[a-z]/.test(password.value)) { return  alert("one lowercase at least")}
     if (!/[0-9]/.test(password.value)) { return  alert("one numeric at least")}
   if (!/[^A-Za-z0-9]/.test(password.value)) { return  alert("any special character ")}
   if (dob.value == "") {
     alert("Date of birth select karo")
     return
   }
   if (course.value == ""){ return alert(" select a course")}
   if (duration.value == ""){ return alert(" select duration of course")}
   if(!selectedFile){return alert("plz select a file")}
   if (!/^[0-9]{5}-[0-9]{7}-[0-9]$/.test(cnic.value.trim())) {
     alert("CNIC is format mein likho: 12345-1234567-1")
     return
   }
   const cleanName = usname.value.trim()
   const cleanEmail = email.value.trim()
   const cleanCnic = cnic.value.trim()  
   try {
     const userCredential = await createUserWithEmailAndPassword(auth, cleanEmail, password.value)
     console.log(userCredential.user.uid)
   
    
   const imageUrl = await uploadImage(selectedFile)
   if (!imageUrl) {
     alert("Account ban gaya lekin image upload nahi hui. Dobara koshish karo")
     return
   } 
     alert("now account create hogya he and picture bh upload hogai he ")
  await setDoc(doc(db, "users" , userCredential.user.uid), {
   username : cleanName,
   email : cleanEmail,
   dob : dob.value,
    cnic : cleanCnic,
    course : course.value,
    duration : duration.value,
    imageUrl : imageUrl
   
  })

     await sendEmailVerification(userCredential.user)
     alert('email has been sent for verification')
     await signOut(auth) 
     window.location.href ="./index.html"; 

   
   }
   
   
   catch (error) {
     console.log(error.code)
     if (error.code == "auth/email-already-in-use") {
       alert("Yeh email pehle se registered hai")
     } 
     else {
       alert("Signup nahi ho saka, dobara koshish karo")
     }
   }

  



 })


async function uploadImage(file) {
  try{
    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', uploadPreset)
    console.log(formData.get('upload_preset'));
    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,{ 
      method : 'POST',
      body: formData
    })
    const data = await response.json()
    if (!response.ok){
      throw new Error(data.error.message)
      
    }
    console.log(data);
    console.log(data.secure_url);
    return data.secure_url
    
  }
  catch(error){ 
    console.log(error.message);
    return null

  }

}


 image.addEventListener("change",()=>{
  selectedFile = image.files[0]
  if(selectedFile){
    imageView.src = URL.createObjectURL(selectedFile)
    imageView.style.display = "block"
    
  }
 })

const durationOfcourse = {
  webapp: ['6 months', '12 months'],
  datascience: ['12 months', '24 months'],
  machineLearning: ['18 months', '30 months'],
  cyber: ['12 months', '18 months']
}

let selectedDurations;
course.addEventListener("change", ()=>{

  selectedDurations = durationOfcourse[course.value]

  console.log(`selected course duratiopn here ${selectedDurations}`);
  duration.innerHTML = `<option value="" disabled selected> select duration for course </option>`
  for (let i = 0 ; i < selectedDurations.length;i++ ){

    const option = document.createElement("option")
    option.value = selectedDurations[i]
    option.textContent = selectedDurations[i]
    duration.append(option)

  }
 
})



  
  
//   await createUserWithEmailAndPassword(auth, email.value ,password.value)

  
//   .then(async(userget)=>{
//     console.log(userget);

//     const imgUp = await imgUpload(userImage);

//     await setDoc(doc(db, "users", userget.user.uid), {
//       email: email.value,
//       dob: dob.value,
//       cnic: cnic.value,
//       course: course.value,
//       imageUrl: imgUp
//     });

//     alert("Account has been created")



//     await sendEmailVerification(userget.user)

//     alert("Account created and verification email sent successfully");
//     // window.location.href="login.html"
//     window.location.href = "./login.html";

//   })
//   .catch((e)=>{
//     console.log(e);
    
//   })

  


// })