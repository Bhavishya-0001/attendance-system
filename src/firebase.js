import { initializeApp } from "firebase/app";

import {
  getFirestore
} from "firebase/firestore";

import {
  getAuth
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA9iZSnSh_rejuNeUwhYwGFOefCZ_vRKVs",
  authDomain: "attendance-system-910c0.firebaseapp.com",
  projectId: "attendance-system-910c0",
  storageBucket: "attendance-system-910c0.firebasestorage.app",
  messagingSenderId: "764244658600",
  appId: "1:764244658600:web:ae5666097f30fd7028f59d"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);