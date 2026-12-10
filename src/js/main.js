const copyYear = document.querySelector('.copy-year');
if (copyYear) {
  copyYear.textContent = new Date().getFullYear();
}

const navigation = document.querySelector('.header-nav');
const openButton = document.querySelector('.open-nav-btn');
const closeButton = document.querySelector('.close-nav-btn');

if (navigation && openButton && closeButton) {
  const desktop = window.matchMedia('(min-width: 600px)');

  function setMenuOpen(isOpen) {
    navigation.classList.toggle('navigation-open', isOpen);
    openButton.setAttribute('aria-expanded', String(isOpen));
  }

  function closeMenu() {
    openButton.focus();
    setMenuOpen(false);
  }

  openButton.addEventListener('click', () => {
    setMenuOpen(true);
    closeButton.focus();
  });
  closeButton.addEventListener('click', closeMenu);
  navigation.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigation.classList.contains('navigation-open')) {
      closeMenu();
    }
  });
  navigation.addEventListener('focusout', (event) => {
    if (!navigation.contains(event.relatedTarget)) {
      setMenuOpen(false);
    }
  });

  desktop.addEventListener('change', () => {
    const focused = document.activeElement;
    if (desktop.matches && (focused === openButton || focused === closeButton)) {
      navigation.querySelector('[aria-current="page"]')?.focus();
    } else if (!desktop.matches && navigation.contains(focused)) {
      openButton.focus();
    }
    setMenuOpen(false);
  });

  navigation.closest('.header-content').classList.add('navigation-enhanced');
}

const contactForm = document.querySelector('.contact-form');
const confirmation = document.querySelector('.contact-confirmation');
const sendButton = contactForm?.querySelector('[type="submit"]');

if (contactForm && sendButton && typeof confirmation?.showModal === 'function') {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    contactForm.reset();
    confirmation.showModal();
  });
  confirmation.addEventListener('close', () => sendButton.focus());
  sendButton.disabled = false;
}
