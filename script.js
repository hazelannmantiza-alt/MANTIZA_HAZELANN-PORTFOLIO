document.addEventListener('DOMContentLoaded', () => {
    const signinForm = document.getElementById('signinForm');
    const signupForm = document.getElementById('signupForm');
    const logoutBtn = document.getElementById('logout');

    // Check if user is logged in; if not, redirect to signin
    if (window.location.pathname.includes('index.html')) {
        const loggedIn = localStorage.getItem('loggedIn');
        if (!loggedIn) {
            window.location.href = 'signin.html';
        }
    }

    // Sign In
    if (signinForm) {
        signinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('signinEmail').value;
            const password = document.getElementById('signinPassword').value;

            // For simplicity, we accept any credentials
            localStorage.setItem('loggedIn', 'true');
            localStorage.setItem('userEmail', email);
            alert(`Welcome back, ${email}`);
            window.location.href = 'index.html';
        });
    }

    // Sign Up
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;

            // Save user to localStorage (just for demo)
            localStorage.setItem('loggedIn', 'true');
            localStorage.setItem('userName', name);
            localStorage.setItem('userEmail', email);
            alert(`Account created for ${name}`);
            window.location.href = 'index.html';
        });
    }

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('loggedIn');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userName');
        });
    }
});

