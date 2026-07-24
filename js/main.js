// Mobile Menu Toggle
const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
        });
    });
}

// Scroll Reveal Animation
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

reveals.forEach(el => observer.observe(el));

// Dynamic Footer Year
document.getElementById('year').textContent = new Date().getFullYear();

// Admission Form Submission (WhatsApp Lead)
const form = document.getElementById('admissionForm');
const statusText = document.getElementById('formStatus');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const data = {
            name: document.getElementById('name').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            email: document.getElementById('email').value.trim(),
            course: document.getElementById('course').value,
            city: document.getElementById('city').value.trim(),
            message: document.getElementById('message').value.trim()
        };

        // Build WhatsApp message
        const text = `Hello Siksha Education Academy,%0A%0AI want admission guidance.%0A%0AStudent Name: ${encodeURIComponent(data.name)}%0AMobile: ${encodeURIComponent(data.phone)}%0AEmail: ${encodeURIComponent(data.email)}%0AInterested Course: ${encodeURIComponent(data.course)}%0APreferred City/State: ${encodeURIComponent(data.city || 'Not specified')}%0ARequirements: ${encodeURIComponent(data.message || 'Not specified')}`;

        if (statusText) {
            statusText.textContent = 'Redirecting to WhatsApp with your inquiry details...';
            statusText.style.color = '#0a2a4a';
        }

        // Open WhatsApp with pre-filled message
        window.open(`https://wa.me/918076118437?text=${text}`, '_blank');

        // Reset form after submission
        setTimeout(() => {
            form.reset();
            if (statusText) {
                statusText.textContent = 'Form submitted successfully! Check WhatsApp.';
                statusText.style.color = 'green';
            }
        }, 2000);
    });
}


// mail
// ============================================================
// ADMISSION FORM - Send to TWO Emails + WhatsApp
// Using FormSubmit.co (Free, No PHP needed)
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    
    const form = document.getElementById('admissionForm');
    const statusText = document.getElementById('formStatus');

    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // ----- 1. Get Form Data -----
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const course = document.getElementById('course').value;
        const city = document.getElementById('city').value.trim();
        const message = document.getElementById('message').value.trim();

        // ----- 2. Validation -----
        if (!name || !phone || !email || !course) {
            if (statusText) {
                statusText.innerHTML = '⚠️ Please fill all required fields.';
                statusText.style.color = '#dc3545';
            }
            return;
        }

        // Show loading status
        if (statusText) {
            statusText.innerHTML = '⏳ Sending your inquiry...';
            statusText.style.color = '#0a2a4a';
        }

        // ----- 3. Prepare Email Data -----
        const emailData = {
            name: name,
            phone: phone,
            email: email,
            course: course,
            city: city || 'Not specified',
            message: message || 'Not specified',
            _subject: 'New Admission Inquiry - Siksha Education Academy',
            _cc: 'info@coxfuture.com',  // ✅ Second email for CC
            _template: 'table',
            _captcha: 'false',
            _autoresponse: 'Thank you for contacting Siksha Education Academy! We will get back to you shortly.'
        };

        // ----- 4. Send Email via FormSubmit.co (AJAX) -----
        const FORM_SUBMIT_URL = 'https://formsubmit.co/ajax/educationconsultancy211@gmail.com';

        fetch(FORM_SUBMIT_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(emailData)
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            console.log('✅ Email sent successfully:', data);
            
            // Update status
            if (statusText) {
                statusText.innerHTML = '✅ Inquiry sent successfully!';
                statusText.style.color = '#28a745';
            }

            // ----- 5. Open WhatsApp -----
            const whatsappText = 
                `Hello Siksha Education Academy,%0A%0A` +
                `I want admission guidance.%0A%0A` +
                `Student Name: ${encodeURIComponent(name)}%0A` +
                `Mobile: ${encodeURIComponent(phone)}%0A` +
                `Email: ${encodeURIComponent(email)}%0A` +
                `Interested Course: ${encodeURIComponent(course)}%0A` +
                `Preferred City/State: ${encodeURIComponent(city || 'Not specified')}%0A` +
                `Requirements: ${encodeURIComponent(message || 'Not specified')}`;

            setTimeout(() => {
                window.open(`https://wa.me/918076118437?text=${whatsappText}`, '_blank');
            }, 600);

            // ----- 6. Reset Form -----
            setTimeout(() => {
                form.reset();
                if (statusText) {
                    statusText.innerHTML = '✅ Form reset. Submit new inquiry anytime.';
                    statusText.style.color = '#5f6f84';
                }
            }, 4000);

        })
        .catch(error => {
            console.error('❌ Email Error:', error);
            
            // Fallback: Open mailto as backup
            const fallbackBody = 
                `Name: ${name}%0A%0A` +
                `Phone: ${phone}%0A%0A` +
                `Email: ${email}%0A%0A` +
                `Course: ${course}%0A%0A` +
                `City/State: ${city || 'Not specified'}%0A%0A` +
                `Requirements: ${message || 'Not specified'}`;

            const mailtoLink = 
                `mailto:educationconsultancy211@gmail.com` +
                `?cc=info@coxfuture.com` +
                `&subject=New%20Admission%20Inquiry` +
                `&body=${fallbackBody}`;

            window.open(mailtoLink, '_blank');

            if (statusText) {
                statusText.innerHTML = '⚠️ Using fallback. Please check your email client.';
                statusText.style.color = '#ffc107';
            }

            // Still open WhatsApp
            const whatsappText = 
                `Hello Siksha Education Academy,%0A%0A` +
                `I want admission guidance.%0A%0A` +
                `Student Name: ${encodeURIComponent(name)}%0A` +
                `Mobile: ${encodeURIComponent(phone)}%0A` +
                `Email: ${encodeURIComponent(email)}%0A` +
                `Interested Course: ${encodeURIComponent(course)}%0A` +
                `Requirements: ${encodeURIComponent(message || 'Not specified')}`;

            setTimeout(() => {
                window.open(`https://wa.me/918076118437?text=${whatsappText}`, '_blank');
            }, 600);
        });
    });
});


const emailData = {
    // ... other fields
    _cc: 'educationconsultancy211@gmail.com',  // ✅ Second email (CC)
    // OR
    _bcc: 'info@coxfuture.com', // ✅ Second email (BCC - hidden)
};

// EmailJS - Alternative Method
// Add this in your HTML head
// <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>

// Initialize EmailJS
(function() {
    emailjs.init({
        publicKey: "YOUR_PUBLIC_KEY",
    });
})();

// Send Email
document.getElementById('admissionForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const templateParams = {
        to_email: 'educationconsultancy211@gmail.com',
        cc_email: 'info@coxfuture.com',
        from_name: document.getElementById('name').value,
        from_phone: document.getElementById('phone').value,
        from_email: document.getElementById('email').value,
        course: document.getElementById('course').value,
        city: document.getElementById('city').value || 'Not specified',
        message: document.getElementById('message').value || 'Not specified',
    };

    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
        .then(function(response) {
            console.log('✅ Email sent!', response);
            // Open WhatsApp...
        })
        .catch(function(error) {
            console.error('❌ Error:', error);
        });
});