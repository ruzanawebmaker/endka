$(document).ready(function() {

    // 1. Modal Interaction (Show/Hide)
    $('#openLogin').on('click', function() {
        $('#loginModal').fadeIn(300);
    });

    $('.close-btn').on('click', function() {
        $('#loginModal').fadeOut(300);
    });

    // 2. Gallery Filtering
    $('.btn-filter').on('click', function() {
        const value = $(this).attr('data-filter');
        
        $('.btn-filter').removeClass('active');
        $(this).addClass('active');

        if(value === 'all') {
            $('.gallery-item').fadeOut(200).promise().done(function() {
                $('.gallery-item').fadeIn(400);
            });
        } else {
            $('.gallery-item').fadeOut(200).promise().done(function() {
                $('.gallery-item.' + value).fadeIn(400);
            });
        }
    });

    // 3. Form Validation
    $('#contactForm').on('submit', function(event) {
        event.preventDefault();
        let isCorrect = true;

        // Clear previous messages
        $('.text-danger').text('');

        // Name Validation
        if ($('#name').val().trim() === '') {
            $('#nameError').text('Please enter your name');
            isCorrect = false;
        }

        // Email Validation
        const userEmail = $('#email').val();
        if (!userEmail.includes('@')) {
            $('#emailError').text('Enter a valid email address');
            isCorrect = false;
        }

        // Password matching
        const p1 = $('#password').val();
        const p2 = $('#confirmPassword').val();
        if (p1 === '' || p1 !== p2) {
            $('#passError').text('Passwords do not match or empty');
            isCorrect = false;
        }

        if (isCorrect) {
            alert('Form submitted! Good job, Ruzana.');
            this.reset();
        }
    });
});