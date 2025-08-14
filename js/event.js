
document.addEventListener("DOMContentLoaded", function () {
    const eventCards = document.querySelectorAll('.event-card');
    const registerButtons = document.querySelectorAll('.register-btn');
    const eventRegistrationForm = document.getElementById('event-registration');


    registerButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const eventTitle = this.dataset.eventTitle;
            console.log(`'Register Now' clicked for: ${eventTitle}`);
        });
    });

    // --- Event Registration Form Submission ---
    if (eventRegistrationForm) {
        eventRegistrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('e.preventDefault() executed. Page should NOT scroll or reload.');

            const firstName = document.getElementById('fName').value;
            const lastName = document.getElementById('lName').value;  
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;

            if (!firstName || !email) { 
                if (window.showNotification) {
                    window.showNotification('Please fill in your first name and email.', 'error');
                } else {
                    console.error('Please fill in your first name and email.');
                }
                return;
            }

            console.log('Event Registration Submitted:', {
                firstName: firstName, 
                lastName: lastName, 
                email: email,
                phone: phone,
                message: message
            });

            if (window.showNotification) {
                window.showNotification(`Thanks for registering, ${firstName}! We'll be in touch.`);
            } else {
                console.log(`Thanks for registering, ${firstName}!`);
            }

            this.reset();
        });
    }


    const animateOnScroll = function() {
        const elementsToAnimate = document.querySelectorAll('.event-card, .private-events-content, .private-events-image');
        elementsToAnimate.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;

            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    document.querySelectorAll('.event-card, .private-events-content, .private-events-image').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    animateOnScroll(); 
    window.addEventListener('scroll', animateOnScroll); 
});