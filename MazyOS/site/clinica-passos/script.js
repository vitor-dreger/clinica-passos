const header = document.querySelector("[data-header]");
const sectionLinks = document.querySelectorAll("[data-section-link]");
const sectionIds = Array.from(sectionLinks).map((link) => link.getAttribute("data-section-link"));
const sections = sectionIds
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 18);
};

const setActiveSection = (id) => {
  sectionLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("data-section-link") === id);
  });
};

let ticking = false;

const updateActiveSection = () => {
  const hashSection = window.location.hash.replace("#", "");
  if (window.scrollY < 20 && sectionIds.includes(hashSection)) {
    setActiveSection(hashSection);
    ticking = false;
    return;
  }

  const readingLine = window.scrollY + window.innerHeight * 0.34;
  let current = "topo";

  sections.forEach((section) => {
    if (section.offsetTop <= readingLine) {
      current = section.id;
    }
  });

  setActiveSection(current);
  ticking = false;
};

const requestActiveSectionUpdate = () => {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(updateActiveSection);
};

setHeaderState();
const initialSection = window.location.hash.replace("#", "");
setActiveSection(sectionIds.includes(initialSection) ? initialSection : "topo");
window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("scroll", requestActiveSectionUpdate, { passive: true });
window.addEventListener("resize", requestActiveSectionUpdate);
window.addEventListener("load", requestActiveSectionUpdate);
window.addEventListener("hashchange", () => {
  const hashSection = window.location.hash.replace("#", "");
  if (sectionIds.includes(hashSection)) {
    setActiveSection(hashSection);
  }
  requestActiveSectionUpdate();
});
requestActiveSectionUpdate();

const revealTargets = document.querySelectorAll(
  ".intro, .proof-section, .strategy-section, .treatments, .intimate-section, .doctor-section, .journey, .media-section, .faq, .contact"
);

revealTargets.forEach((target) => {
  target.setAttribute("data-reveal", "");
});

if (window.location.hash) {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
} else if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((target) => observer.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cometCards = document.querySelectorAll(".comet-card");
const testimonials = document.querySelector("[data-testimonials]");

if (!prefersReducedMotion) {
  cometCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;

      card.style.setProperty("--mx", `${x}%`);
      card.style.setProperty("--my", `${y}%`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--mx", "50%");
      card.style.setProperty("--my", "50%");
    });
  });
}

const reviewData = [
  {
    name: "Débora Rosa de Souza",
    initials: "DR",
    designation: "1 avaliação · um ano atrás",
    quote:
      "Espaço super agradável e acolhedor, as profissionais que me atenderam foram todas muito simpáticas e o atendimento que eu recebi de massagem relaxante foi maravilhoso. Gostei de poder ficar bem a vontade na sala durante a sessão, em outros lugares tinha sentido um pouco de falta de privacidade.",
  },
  {
    name: "Pollymara Monique",
    initials: "PM",
    designation: "1 avaliação · um ano atrás",
    quote:
      "Melhor clínica que já fui, em todos os sentidos. O espaço é maravilhoso, atendimento impecável e, é claro, o resultado do procedimento que fiz foi o melhor.",
  },
  {
    name: "Pupilla Daniela",
    initials: "PD",
    designation: "Local Guide · editado há 5 meses",
    quote: "O Dr. Lucas tem um dom em suas mãos. Ameiiii o meu nariz e meus lábios.",
  },
  {
    name: "Alex Romanello",
    initials: "AR",
    designation: "Local Guide · um ano atrás",
    quote:
      "Atendimento incrível, muito paciente para quem tem medo de agulhas, que é o meu caso. Gostei muito do resultado.",
  },
  {
    name: "Arthur Gomide",
    initials: "AG",
    designation: "7 avaliações · um ano atrás",
    quote:
      "A Clínica Passos é excepcional. Desde o primeiro atendimento até o acompanhamento final, demonstram cuidado e profissionalismo.",
  },
  {
    name: "Lenivaldo Marcos de Oliveira",
    initials: "LO",
    designation: "1 avaliação · editado há um ano",
    quote: "Experiência fantástica, com grandes profissionais e atendimento personalizado.",
  },
  {
    name: "Juliana Rhis",
    initials: "JR",
    designation: "6 avaliações · editado há um ano",
    quote: "Atendimento impecável. Dr. Lucas e Dra. Joyce fizeram meu botox e cuidaram do meu processo de emagrecimento.",
  },
  {
    name: "Sandro Duarte de Macedo",
    initials: "SM",
    designation: "8 avaliações · um ano atrás",
    quote: "Clínica muito boa. Profissional qualificado e eficiente. Super indico.",
  },
  {
    name: "Rosineide Andrade",
    initials: "RA",
    designation: "9 avaliações · 6 fotos · um ano atrás",
    quote: "Avaliou a Clínica Passos com 5 estrelas. O texto da avaliação não aparece no material enviado.",
  },
  {
    name: "Ana Luiza Lopes Corrêa",
    initials: "AL",
    designation: "1 avaliação · 10 meses atrás",
    quote: "Avaliou a Clínica Passos com 5 estrelas. O texto da avaliação não aparece no material enviado.",
  },
];

if (testimonials) {
  const nameEl = testimonials.querySelector("[data-review-name]");
  const designationEl = testimonials.querySelector("[data-review-designation]");
  const quoteEl = testimonials.querySelector("[data-review-quote]");
  const activeAvatar = testimonials.querySelector("[data-avatar-active]");
  const prevAvatar = testimonials.querySelector("[data-avatar-prev]");
  const nextAvatar = testimonials.querySelector("[data-avatar-next]");
  const prevButton = testimonials.querySelector("[data-review-prev]");
  const nextButton = testimonials.querySelector("[data-review-next]");
  let activeReview = 0;

  const reviewAt = (index) => reviewData[(index + reviewData.length) % reviewData.length];

  const renderReview = () => {
    const current = reviewAt(activeReview);
    const previous = reviewAt(activeReview - 1);
    const next = reviewAt(activeReview + 1);

    nameEl.textContent = current.name;
    designationEl.textContent = current.designation;
    quoteEl.textContent = current.quote;
    activeAvatar.textContent = current.initials;
    prevAvatar.textContent = previous.initials;
    nextAvatar.textContent = next.initials;
  };

  prevButton.addEventListener("click", () => {
    activeReview = (activeReview - 1 + reviewData.length) % reviewData.length;
    renderReview();
  });

  nextButton.addEventListener("click", () => {
    activeReview = (activeReview + 1) % reviewData.length;
    renderReview();
  });

  renderReview();
}
