export const PENDING_SECTION_KEY = "leafio:pending-section";

export function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);

  if (!section) {
    console.error(`Section "${sectionId}" was not found.`);
    return;
  }

  const navbar = document.querySelector("[data-site-navbar]");
  const navbarHeight = navbar ? navbar.getBoundingClientRect().height : 0;
  const currentScrollY = window.scrollY;
  const sectionTop = currentScrollY + section.getBoundingClientRect().top;
  const navbarOffset = sectionTop < currentScrollY ? navbarHeight : 0;
  const top = sectionTop - navbarOffset;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: "smooth",
  });
}
