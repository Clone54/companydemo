const wrapper = document.querySelector('.wrapper');
const signUpLink = document.querySelector('.signUp-link');
const signInLink = document.querySelector('.signIn-link');
const signUpForm = document.querySelector('.form-wrapper.sign-up form');
const signInForm = document.querySelector('.form-wrapper.sign-in form');

// Function to toggle between sign-up and sign-in forms
function toggleForms() {
    if (wrapper.classList.contains('animate-signUp')) {
        wrapper.classList.remove('animate-signUp');
        wrapper.classList.add('animate-signIn');
    } else {
        wrapper.classList.remove('animate-signIn');
        wrapper.classList.add('animate-signUp');
    }
}

// Event listener for sign-up link click
signUpLink.addEventListener('click', (event) => {
    event.preventDefault(); // Prevent default link behavior
    toggleForms();
});

// Event listener for sign-in link click
signInLink.addEventListener('click', (event) => {
    event.preventDefault(); // Prevent default link behavior
    toggleForms();
});

// Event listener for sign-up form submission
signUpForm.addEventListener('submit', async (event) => {
    event.preventDefault(); // Prevent default form submission behavior

    // AJAX request to sign-up endpoint
    // Include code for sending form data to server as shown in previous message
});

// Event listener for sign-in form submission
signInForm.addEventListener('submit', async (event) => {
    event.preventDefault(); // Prevent default form submission behavior

    // AJAX request to sign-in endpoint
    // Include code for sending form data to server as shown in previous message
});
