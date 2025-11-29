 const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
        .then(function() {
          alert('✅ Your message has been sent successfully!');
          contactForm.reset();
        }, function(error) {
          console.error('❌ Error:', error);
          alert('❌ Failed to send message. Please try again.');
        });
    });



   document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll('.offcanvas a.nav-link');
    const offcanvasElement = document.getElementById('offcanvasNavbar');
    const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasElement);

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        offcanvas.hide();
      });
    });
  });