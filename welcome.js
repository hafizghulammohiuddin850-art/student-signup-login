import { firebaseConfig } from "./firebase_config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";
const app = initializeApp(firebaseConfig)
const auth = getAuth(app)

// console.log(auth);
const db = getFirestore(app);

const userName = document.getElementById("userName")
const userImage = document.getElementById("userImage")
const userCourse = document.getElementById("userCourse")
const CourseDuration = document.getElementById("CourseDuration")
const logout = document.getElementById("logout")

const courseName = {
    webapp: 'Web and App Development',
    datascience: 'Data Science and AI Database',
    machineLearning: 'Machine Learning and Data Algorithms',
    cyber: 'Cyber Security and Networking'
}

onAuthStateChanged(auth , async (currentUser)=>{
    if (!currentUser){
    window.location.href = "./index.html"
    return
}
    const snap = await getDoc(doc(db, "users", currentUser.uid))

    const data = snap.data();

    console.log(data);

    if (!snap.exists()){
        userName.textContent = currentUser.displayName
        userImage.src = currentUser.photoURL
        userCourse.textContent = "-"
        return                      
    }
    userImage.src = data.imageUrl
    userName.textContent = data.username ;
    userCourse.textContent = courseName[data.course] ;
    CourseDuration.textContent = data.duration;
    
})
logout.addEventListener("click", async ()=>{
    await signOut(auth)
    window.location.href = "./index.html"

})  
