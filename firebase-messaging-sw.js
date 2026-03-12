importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAI5eJlcEoobCRbnVvo8P577hIYD-CW5AQ",
  authDomain: "delmas-948a9.firebaseapp.com",
  projectId: "delmas-948a9",
  messagingSenderId: "846789755458",
  appId: "1:846789755458:web:4a741b0b53c589645963db"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification.title || "Delmas Clothing";
  const options = {
    body: payload.notification.body,
    icon: 'https://test-meee.vercel.app/icon-192.png', // Or any logo link
  };
  self.registration.showNotification(title, options);
});
