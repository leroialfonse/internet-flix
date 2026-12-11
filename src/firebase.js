import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { addDoc, getFirestore, collection } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
    apiKey: "AIzaSyD7PZ4i8pSjQ1kF5tWZ3TLCq1hRo9pZ4nc",
    authDomain: "netflix-clone-703c1.firebaseapp.com",
    projectId: "netflix-clone-703c1",
    storageBucket: "netflix-clone-703c1.firebasestorage.app",
    messagingSenderId: "473933175998",
    appId: "1:473933175998:web:39fb88f09b6c7b2e9f12ef"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        console.log('working.../')
        const user = res.user;
        await addDoc(collection(db, "user "), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        });
    }
    catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '))

    }
}

const login = async (email, password) => {
    try {

        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '))

    }

}

const logout = async () => {
    await signOut(auth);
}

export { auth, db, login, signup, logout };
