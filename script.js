document.addEventListener('DOMContentLoaded', () => {
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Handle Form Submission
    const form = document.getElementById('bookingForm');
    
    if(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop page refresh

            // Get values (Basic Security: Sanitization would happen on backend)
            const name = document.getElementById('name').value;
            const eventType = document.getElementById('eventType').value;
            
            // Validate (Simple frontend validation)
            if(name.length < 3) {
                alert("Please enter a valid name.");
                return;
            }

            // Simulate sending data
            alert(`Thank you, ${name}! \nYour request for the ${eventType} has been received. \nWe will contact you shortly to discuss specific requirements like Menu and Decor.`);
            
            // Reset form
            form.reset();
        });
    }
});