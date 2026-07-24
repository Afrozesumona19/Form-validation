document.getElementById('contactForm').addEventListener('submit', function (event) {
    // Prevent the default browser form submission
    event.preventDefault();

    // Track the overall form validity state
    let isFormValid = true;

    // 1. Define input fields and their feedback containers
    const fields = [
        { 
            input: document.getElementById('name'), 
            feedback: document.getElementById('nameFeedback'),
            validate: (val) => val.trim() === '' ? 'Name is required.' : ''
        },
        { 
            input: document.getElementById('email'), 
            feedback: document.getElementById('emailFeedback'),
            validate: (val) => {
                if (val.trim() === '') return 'Email is required.';
                // Simple email pattern matching
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return !emailRegex.test(val) ? 'Please enter a valid email address.' : '';
            }
        },
        { 
            input: document.getElementById('phone'), 
            feedback: document.getElementById('phoneFeedback'),
            validate: (val) => {
                if (val.trim() === '') return 'Phone number is required.';
                // Standard 10+ digit digit pattern check
                const phoneRegex = /^\+?[0-9]{10,15}$/;
                return !phoneRegex.test(val.replace(/[\s-]/g, '')) ? 'Please enter a valid phone number.' : '';
            }
        },
        { 
            input: document.getElementById('address'), 
            feedback: document.getElementById('addressFeedback'),
            validate: (val) => val.trim() === '' ? 'Address is required.' : ''
        },
        { 
            input: document.getElementById('message'), 
            feedback: document.getElementById('messageFeedback'),
            validate: (val) => val.trim() === '' ? 'Message cannot be left empty.' : ''
        }
    ];

    // 2. Clear general success message on every new validation run
    const successMessage = document.getElementById('successMessage');
    successMessage.textContent = '';

    // 3. Loop through fields to validate and toggle Bootstrap classes
    fields.forEach(field => {
        const errorMessage = field.validate(field.input.value);

        if (errorMessage) {
            // Apply error classes
            field.input.classList.remove('is-valid');
            field.input.classList.add('is-invalid');
            field.feedback.textContent = errorMessage;
            isFormValid = false;
        } else {
            // Apply valid classes
            field.input.classList.remove('is-invalid');
            field.input.classList.add('is-valid');
            field.feedback.textContent = '';
        }
    });

    // 4. Handle successful validation payload
    if (isFormValid) {
        successMessage.textContent = 'Form submitted successfully!';
        
        // Reset classes and form values after completion
        fields.forEach(field => field.input.classList.remove('is-valid'));
        document.getElementById('contactForm').reset();
        
        // Place your backend AJAX / Fetch request API logic here if required
    }
});
