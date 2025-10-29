class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .navbar {
          transition: all 0.3s ease;
        }
        .navbar.scrolled {
          background-color: rgba(30, 58, 138, 0.95);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .nav-link {
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 0;
          left: 0;
          background-color: #D4AF37;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
      </style>
      <nav class="navbar fixed w-full z-50 py-4 px-6 bg-primary">
        <div class="container mx-auto flex justify-between items-center">
          <a href="/" class="text-2xl font-bold text-white">
            <span class="text-secondary">Global</span>Key
          </a>
          <div class="hidden md:flex space-x-8">
            <a href="#featured" class="nav-link text-white hover:text-secondary">Destinations</a>
            <a href="#why-us" class="nav-link text-white hover:text-secondary">Why Us</a>
            <a href="#how-it-works" class="nav-link text-white hover:text-secondary">Process</a>
            <a href="#contact" class="nav-link text-white hover:text-secondary">Contact</a>
            <a href="https://wa.me/12495179991" target="_blank" class="nav-link text-white hover:text-secondary flex items-center">
              <i data-feather="message-square" class="mr-1 w-4 h-4"></i> WhatsApp
            </a>
            <a href="https://t.me/globalkeyinvestments" target="_blank" class="nav-link text-white hover:text-secondary flex items-center">
              <i data-feather="send" class="mr-1 w-4 h-4"></i> Telegram
            </a>
</div>
          <button class="md:hidden text-white focus:outline-none">
            <i data-feather="menu"></i>
          </button>
        </div>
      </nav>
    `;
  }
}