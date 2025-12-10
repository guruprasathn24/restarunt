import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDymGkPAMLwjWZoETlWONFf0qizEZizv5c",
    authDomain: "login-dfbcb.firebaseapp.com",
    projectId: "login-dfbcb",
    storageBucket: "login-dfbcb.appspot.com",
    messagingSenderId: "1076925952050",
    appId: "1:1076925952050:web:6840132fbe1862fb184c2b"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

class UserAuth {
    constructor() {
        this.currentUser = null;
        this.username = null;
        this.userId = null;
        this.init();
    }

    async init() {
        return new Promise((resolve) => {
            onAuthStateChanged(auth, async (user) => {
                if (user) {
                    this.userId = user.uid;
                    
                    // Get user data from Firestore
                    try {
                        const userRef = doc(db, "users", user.uid);
                        const userSnap = await getDoc(userRef);
                        
                        if (userSnap.exists()) {
                            const userData = userSnap.data();
                            this.username = userData.username;
                            this.currentUser = user;
                            
                            // Store in localStorage for quick access
                            localStorage.setItem('currentUser', this.username);
                            localStorage.setItem('userEmail', user.email);
                            localStorage.setItem('userId', user.uid);
                            localStorage.setItem('isLoggedIn', 'true');
                            
                            // Store member since date
                            if (userData.createdAt) {
                                const joinDate = userData.createdAt.toDate ? 
                                    userData.createdAt.toDate() : 
                                    new Date(userData.createdAt);
                                localStorage.setItem('memberSince', joinDate.toISOString());
                            }
                        }
                    } catch (error) {
                        console.error("Error fetching user data:", error);
                    }
                } else {
                    // Check localStorage for cached user
                    const cachedUser = localStorage.getItem('currentUser');
                    if (cachedUser) {
                        this.username = cachedUser;
                    } else {
                        this.username = 'Guest';
                        localStorage.setItem('currentUser', 'Guest');
                    }
                    localStorage.setItem('isLoggedIn', 'false');
                }
                resolve();
            });
        });
    }

    getUsername() {
        return this.username || localStorage.getItem('currentUser') || 'Guest';
    }

    getUserId() {
        return this.userId || localStorage.getItem('userId');
    }

    isLoggedIn() {
        return localStorage.getItem('isLoggedIn') === 'true';
    }

    async logout() {
        try {
            await signOut(auth);
            localStorage.removeItem('currentUser');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userId');
            localStorage.removeItem('memberSince');
            localStorage.setItem('isLoggedIn', 'false');
            window.location.href = 'Login.html';
        } catch (error) {
            console.error("Logout error:", error);
        }
    }
}

// Create and export a singleton instance
const userAuth = new UserAuth();
export default userAuth;