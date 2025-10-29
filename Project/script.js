// Main JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
  // Add WhatsApp floating button
  // WhatsApp floating button
  const whatsappBtn = document.createElement('a');
  whatsappBtn.href = 'https://wa.me/12495179991';
  whatsappBtn.target = '_blank';
  whatsappBtn.className = 'whatsapp-float';
  whatsappBtn.innerHTML = '<i data-feather="message-square" style="width: 36px; height: 36px;"></i>';
  whatsappBtn.title = 'Chat with us on WhatsApp';
  document.body.appendChild(whatsappBtn);

  // Telegram floating button
  const telegramBtn = document.createElement('a');
  telegramBtn.href = 'https://t.me/globalkeyinvestments';
  telegramBtn.target = '_blank';
  telegramBtn.className = 'telegram-float';
  telegramBtn.innerHTML = '<i data-feather="send" style="width: 36px; height: 36px;"></i>';
  telegramBtn.title = 'Message us on Telegram';
  document.body.appendChild(telegramBtn);
// Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Form submission handling
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would typically send the form data to your server
            alert('Thank you for your inquiry. Our team will contact you shortly.');
            this.reset();
        });
    }
});