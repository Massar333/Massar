import { initializeApp } from 'firebase/app';
import { addDoc, collection, getDocs, getFirestore, orderBy, query } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCsv367O3-mnS74PzQ7ic-RXbhcZuEZhp0',
  authDomain: 'massar-1523e.firebaseapp.com',
  projectId: 'massar-1523e',
  storageBucket: 'massar-1523e.firebasestorage.app',
  messagingSenderId: '840342396505',
  appId: '1:840342396505:web:7e161c63196ca8878a5b48',
  measurementId: 'G-FBJWDXDQNL',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export const submissionsCollection = collection(db, 'submissions');
export { addDoc, getDocs, orderBy, query };
export default db;
