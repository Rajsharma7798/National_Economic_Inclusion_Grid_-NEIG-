import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDasQx87pZtSIS-lmXjeDDSjhJIfSbpI5E",
    authDomain: "neig-ce23d.firebaseapp.com",
    projectId: "neig-ce23d",
    storageBucket: "neig-ce23d.firebasestorage.app",
    messagingSenderId: "852658086244",
    appId: "1:852658086244:web:5c57c680adef2a1bee5a71",
    measurementId: "G-8412R78FQM"
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let analytics;
if (typeof window !== 'undefined') {
    isSupported().then((supported) => {
        if (supported) {
            analytics = getAnalytics(app);
        }
    });
}

export { app, auth, db, analytics };
