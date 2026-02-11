console.log ("Java Script is Working!")

// Get forms and toggle links

const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const showRegister = document.getElementById('showRegister');
const showLogin = document.getElementById('showLogin');

const username = document.getElementById('username')
const password = document.getElementById('password')

const regUsername = document.getElementById('regUsername');
const regEmail = document.getElementById('regEmail');
const regPassword = document.getElementById('regPassword');
const regConfirmPassword = document.getElementById('regConfirmPassword');

const loginError = document.getElementById('loginError');
const registerError = document.getElementById('registerError');


// Toggle to registration form 
showRegister.addEventListener('click', () => {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
});

// Toggle to login form
showLogin.addEventListener('click', () => {
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
});

// Function to get saved users from localStorage 
function getUsers() {
    const users = localStorage.getItem('user');
    return users ? JSON.parse (users) : [];
}

// Function to save users to localStorage 
function saveUsers(users){
    localStorage.setItem('users', JSON.stringify(users)); 
}

// Handle registration 

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    registerError.textContent = '';

    const username = regUsername.value.trim();
    const email = regEmail.value.trim();
    const password = regPassword.value;
    const confirmPassword = regConfirmPassword.value;

    // check if password match 
if (password !== confirmPassword) {
    registerError.textContent = 'Password do not match!'
    return;
}

if (password.length < 6) {
    registerError.textContent = 'Password must be at least 6 characters';
    return;
}

let users = getUsers();

if (users.find(u => u.username === username)){
    registerError.textContent = 'Username already exist!';
    return;
}

if (users.find(u => u.email === email)){
   registerError.textContent = 'Email already registered!';
    return;
}

users.push({ username, email, password });
saveUsers(users);

registerForm.reset();
registerForm.style.display = 'none';
loginForm.style.display = 'block';

});

// Handle login 
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    loginError.textContent = '';
    loginError,style.color = 'red';

    const username = loginUsername.value.trim();
    const password = loginPassword.value;

    let users = getUsers();

    const user = users.find(u => u.username === username);

    if (user) {
        loginError.textContent = 'User not found!';
        return;
    }

    if (user.password !== password) {
        loginError.textContent = 'Wrong password!';
        return;
    }

    loginError.style.color = 'green';
    loginError.textContent = 'Welcome ${username}!';
});