import {
    collection,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Slide functions for form switching
function slideSignup() {
    const formContainer = document.getElementById("form-container");
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        formContainer.style.transform = "translateX(-50%)";
    } else {
        formContainer.style.transform = "translateX(-50%)";
    }
}

function slideLogin() {
    const formContainer = document.getElementById("form-container");
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        formContainer.style.transform = "translateX(0)";
    } else {
        formContainer.style.transform = "translateX(0)";
    }
}

// Make functions globally available
window.slideSignup = slideSignup;
window.slideLogin = slideLogin;

// Initialize form position on load
window.addEventListener("load", () => {
    slideLogin();
    // Adjust form height on mobile
    if (window.innerWidth <= 768) {
        const formBox = document.getElementById("form-box");
        formBox.style.height = window.innerHeight + "px";
    }
});

// Handle window resize
window.addEventListener("resize", () => {
    if (window.innerWidth <= 768) {
        const formBox = document.getElementById("form-box");
        formBox.style.height = window.innerHeight + "px";
    }
});

// Form elements
const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");

const usernameInput = document.getElementById("username-signup");
const usernameError = document.getElementById("username-error");

const emailInput = document.getElementById("email-signup");
const emailError = document.getElementById("email-error");

const passwordInput = document.getElementById("password-signup");
const passwordError = document.getElementById("password-error");

// Username validation
usernameInput.addEventListener("input", async () => {
    const username = usernameInput.value.trim();
    usernameError.textContent = "";

    if (username.length === 0) return;

    try {
        const usernameDocRef = window.doc(window.db, "usernames", username);
        const usernameSnap = await window.getDoc(usernameDocRef);

        if (usernameSnap.exists()) {
            usernameError.textContent = "Username already taken!";
        }
    } catch (error) {
        console.error("Error:", error);
    }
});

// Email validation
emailInput.addEventListener("input", async () => {
    emailError.textContent = "";
    const email = emailInput.value.trim();

    if (email.length === 0) return;

    try {
        const q = query(
            collection(window.db, "users"),
            where("email", "==", email)
        );

        const result = await getDocs(q);

        if (!result.empty) {
            emailError.textContent = "Email already registered!";
        }
    } catch (error) {
        console.error("Error:", error);
    }
});

// Password validation
passwordInput.addEventListener("input", () => {
    const password = passwordInput.value;
    passwordError.textContent = "";

    if (password.length === 0) return;

    if (password.length < 8) {
        passwordError.textContent = "Min 8 characters required";
    } else if (!/[A-Z]/.test(password)) {
        passwordError.textContent = "Uppercase letter missing";
    } else if (!/[a-z]/.test(password)) {
        passwordError.textContent = "Lowercase letter missing";
    } else if (!/[0-9]/.test(password)) {
        passwordError.textContent = "Number missing";
    } else if (!/[@#$%!]/.test(password)) {
        passwordError.textContent = "Special character missing";
    }
});

// Signup form submission
signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!document.getElementById("agree-terms").checked) {
        alert("Accept Terms & Conditions first!");
        return;
    }

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Final validation
    if (username.length === 0) {
        usernameError.textContent = "Username is required";
        return;
    }

    if (email.length === 0) {
        emailError.textContent = "Email is required";
        return;
    }

    if (password.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters";
        return;
    }

    try {
        // Check if username exists
        const usernameDocRef = window.doc(window.db, "usernames", username);
        const usernameSnap = await window.getDoc(usernameDocRef);

        if (usernameSnap.exists()) {
            usernameError.textContent = "Username already taken!";
            return;
        }

        // Check if email exists
        const q = query(
            collection(window.db, "users"),
            where("email", "==", email)
        );

        const result = await getDocs(q);

        if (!result.empty) {
            emailError.textContent = "Email already registered!";
            return;
        }

        // Create user with Firebase Auth
        const userCredential = await window.createUserWithEmailAndPassword(window.auth, email, password);
        const user = userCredential.user;

        // Save username mapping
        await window.setDoc(usernameDocRef, { uid: user.uid });

        // Save user data to Firestore
        await window.setDoc(window.doc(window.db, "users", user.uid), {
            username: username,
            email: email,
            createdAt: new Date(),
        });

        // Store user data in localStorage
        localStorage.setItem('currentUser', username);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userId', user.uid);

        alert("Registration Successful!");
        window.location.href = "home.html";

    } catch (err) {
        console.error("Sign Up Error:", err);
        alert("Sign Up Failed: " + err.message);
    }
});

// Login form submission
loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    let identifier = document.getElementById("email-login").value.trim();
    const password = document.getElementById("password-login").value;

    try {
        let username = identifier;
        let email = identifier;

        // If identifier doesn't contain @, assume it's a username
        if (!identifier.includes("@")) {
            const ref = window.doc(window.db, "usernames", identifier);
            const snap = await window.getDoc(ref);

            if (!snap.exists()) {
                alert("Username not found");
                return;
            }

            const uid = snap.data().uid;
            const userRef = window.doc(window.db, "users", uid);
            const userSnap = await window.getDoc(userRef);

            if (!userSnap.exists()) {
                alert("User data not found");
                return;
            }

            const userData = userSnap.data();
            email = userData.email;
            username = userData.username;
        } else {
            // If it's an email, we need to get the username
            const q = query(
                collection(window.db, "users"),
                where("email", "==", email)
            );
            
            const result = await getDocs(q);
            if (!result.empty) {
                const userData = result.docs[0].data();
                username = userData.username;
            }
        }

        // Sign in with Firebase Auth
        await window.signInWithEmailAndPassword(window.auth, email, password);

        // Store user data in localStorage
        localStorage.setItem('currentUser', username);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('isLoggedIn', 'true');

        alert("Login Successful!");
        window.location.href = "home.html";

    } catch (err) {
        console.error("Login Error:", err);
        alert("Login Failed: " + err.message);
    }
});