<script>
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";


const firebaseConfig = {
apiKey: "AIzaSyConVHGKJ3izvYiaupXT6Apq032MukLJtU",
authDomain: "go-juice-e13ad.firebaseapp.com",
projectId: "go-juice-e13ad",
storageBucket: "go-juice-e13ad.firebasestorage.app",
messagingSenderId: "788192280836",
appId: "1:788192280836:web:3d3002f0236ed5a95a5051",
measurementId: "G-EYZJH7Z97X"
};


export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
</script>