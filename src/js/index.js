function openModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('loginModal').style.display = 'none';
}

function showSignup() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'block';
}

function showLogin() {
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
}

function handleLogin() {
    let email = document.getElementById('loginEmail').value;
    let password = document.getElementById('loginPassword').value;

    if (email && password) {
        window.location.href = 'app.html';
    } else {
        alert('Please fill in all fields');
    }
}

function handleSignup() {
    let name = document.getElementById('signupName').value;
    let email = document.getElementById('signupEmail').value;
    let password = document.getElementById('signupPassword').value;

    if (name && email && password) {
        window.location.href = 'app.html';
    } else {
        alert('Please fill in all fields');
    }
}

function redeemCode() {
    let code = document.getElementById('promoCode').value;
    if (code === "FREE1MONTH") {
        alert("Success! 1 Month added to your account.");
    } else {
        alert("Invalid code. Try 'FREE1MONTH'");
    }
}