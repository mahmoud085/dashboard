// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// لو هتحتاج قاعدة البيانات (Firestore) مستقبلاً ضيف السطر ده:
// import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBl99pZj6HoFK2j-Wb34cqyCIeiY1kLYPE",
  authDomain: "dashboard-f4f0e.firebaseapp.com",
  projectId: "dashboard-f4f0e",
  storageBucket: "dashboard-f4f0e.firebasestorage.app",
  messagingSenderId: "179976268235",
  appId: "1:179976268235:web:2acb03d1cdc0ddb37c6e4e",
  measurementId: "G-LPSRKQEQRV",
};

// تشغيل الفايربيز
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// تصدير الـ app علشان نستخدمه في باقي الصفحات لو احتجناه
export { app, analytics };
export default app;
