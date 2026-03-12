document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. General Smooth Scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target){
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // --- 2. Sign Up Logic ---
    const signupForm = document.getElementById('signupForm');
    if(signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const pass = document.getElementById('signupPassword').value;
            const confirmPass = document.getElementById('signupConfirmPassword').value;

            // Simple Validation
            if(pass !== confirmPass) {
                alert("Passwords do not match!");
                return;
            }
            if(pass.length < 6) {
                alert("Password must be at least 6 characters for security.");
                return;
            }

            // Simulate Saving to Database (using LocalStorage)
            localStorage.setItem('eventUser', JSON.stringify({ name: name, email: email, pass: pass }));
            
            alert("Account Created Successfully! Redirecting to Login...");
            window.location.href = 'login.html';
        });
    }

    // --- 3. Login Logic ---
    const loginForm = document.getElementById('loginForm');
    if(loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const pass = document.getElementById('loginPassword').value;

            // Retrieve stored user
            const storedUser = JSON.parse(localStorage.getItem('eventUser'));

            if(storedUser && storedUser.email === email && storedUser.pass === pass) {
                alert(`Welcome back, ${storedUser.name}!`);
                window.location.href = 'index.html'; // Redirect to home
            } else {
                alert("Invalid Email or Password. (Hint: Sign up first!)");
            }
        });
    }

    // --- 4. Booking Form Logic (from previous step) ---
    const bookingForm = document.getElementById('bookingForm');
    if(bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            alert(`Thank you, ${name}! Your request has been received.`);
            bookingForm.reset();
        });
    }
});