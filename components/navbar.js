class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        nav {
          background: white;
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 1000;
        }
        .logo { 
          font-size: 1.5rem;
          font-weight: 700;
          color: black;
          text-decoration: none;
        }
        .nav-links { 
          display: flex;
          gap: 2rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .nav-links a { 
          color: #333;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s;
          position: relative;
        }
        .nav-links a:hover { 
          color: #000;
        }
        .nav-links a::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: black;
          transition: width 0.3s;
        }
        .nav-links a:hover::after {
          width: 100%;
        }
        .menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
        }
        @media (max-width: 768px) {
          .nav-links {
            display: none;
            flex-direction: column;
            position: absolute;
            top: 80px;
            left: 0;
            width: 100%;
            background: white;
            padding: 2rem;
            box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
          }
          .nav-links.active {
            display: flex;
          }
          .menu-btn {
            display: block;
          }
        }
      </style>
      <nav>
        <a href="/" class="logo">Minimalist Muse</a>
        <button class="menu-btn">
          <i data-feather="menu"></i>
        </button>
        <ul class="nav-links">
          <li><a href="#work">Work</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    `;
    
    // Add mobile menu toggle functionality
    const menuBtn = this.shadowRoot.querySelector('.menu-btn');
    const navLinks = this.shadowRoot.querySelector('.nav-links');
    
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      feather.replace();
    });
    
    // Close menu when clicking a link (for mobile)
    this.shadowRoot.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
}
customElements.define('custom-navbar', CustomNavbar);