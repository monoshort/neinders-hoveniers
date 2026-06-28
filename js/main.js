const PROJECT_IMAGES = [
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_cdec5220954848e488ec6989aae76e54mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_b6d73c632e4d4b22a55a6be493e7f734mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_80941d3d9c9542fa92cf9157ea1c3518mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_9568ca769ec9465c887478162e7a3f0amv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_3847d5233d53473483daa8900fb51a04mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_957dec09419d44af95f0e6c25dc15d4cmv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_82a9a146089a4dc49d020490082f6b96mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_30d76560e9b64b03979c3174a2dbae6dmv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_21d0c26a7bec4d2092863b131821127cmv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_8e831b47ac7e401e9fd9c92e1e799a87mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_5d033d89e10d407a9efac36d059abb8bmv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_8b00b2e105aa436794bea93c25576e3amv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_fffa41dac5574d6a8d69298a5504a6bemv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_f0b7137928084cf58559d6e81cd0e449mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_e60b501d9c2d4ab1817aad68ae4c258cmv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_b86f1fbe643f4b0a9767a00e430afeb8mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_a3330d51a9b943fbb61e747a24dfa799mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_a5bd2fb721fe41f2b5c0ae0d1936a19emv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_323efdf17a0845438f19dcd349517fb9mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_276b8ce463dc4efb9812867930b442eamv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_84e613255f1c4e8da150535175975c70mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_37c1ce22994b4f48a50e2b97136b107dmv2-1.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_03eb555e59aa40a0b8d14247134ccb7amv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_1d4c616f4a2c465d8619f6c593c7d70dmv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_fdb52ba84a3a4372882d02a3f84038c9mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_efa6de8d0e194563a7f81d71e334db37mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_ed787220b73849b4b3cd8c2bb3049e47mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_555bdbdb1b8f4278981bcf67a244e971mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_cdfe124fbee344c6b1cfe61a926cc43amv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_86b390bfe60c4f78b624f1ab15abf6fbmv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_83a08c03d4824588945820b4d3d9b156mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_0b0e3733a11f43a49fd7ebc1fd26eb6emv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_2fcbf2fe0d49407789ad232e510879a1mv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_3d1394e350ec40b390389d59e372d5dbmv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_7d6d2cee404c48b6bbd52c415ff56a9dmv2.jpg",
  "https://neindershoveniers.nl/wp-content/uploads/2024/09/d9b153_48f53ee0c0d046ee84059108f89e111fmv2.jpg",
];

document.getElementById("year").textContent = new Date().getFullYear();

function initGallery() {
  const gallery = document.getElementById("gallery");
  if (!gallery) return;

  PROJECT_IMAGES.forEach((src, index) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "gallery-item reveal";
    item.setAttribute("role", "listitem");
    item.setAttribute("aria-label", `Projectfoto ${index + 1} vergroten`);
    item.dataset.index = String(index);

    const img = document.createElement("img");
    img.src = src;
    img.alt = `Tuinproject Neinders Hoveniers — foto ${index + 1}`;
    img.loading = "lazy";
    img.width = 600;
    img.height = 450;

    item.appendChild(img);
    gallery.appendChild(item);
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  elements.forEach((el) => observer.observe(el));
}

function initHeader() {
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("site-nav");
  const backdrop = document.getElementById("nav-backdrop");
  const toggle = document.querySelector(".nav-toggle");

  const setNavOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
    document.body.classList.toggle("nav-open", open);

    if (backdrop) {
      backdrop.classList.toggle("visible", open);
      backdrop.hidden = !open;
      backdrop.setAttribute("aria-hidden", String(!open));
    }
  };

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    setNavOpen(!open);
  });

  backdrop?.addEventListener("click", () => setNavOpen(false));

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setNavOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setNavOpen(false);
    }
  });
}

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxStage = document.getElementById("lightbox-stage");
  const counter = document.getElementById("lightbox-counter");
  const closeBtn = lightbox.querySelector(".lightbox-close");
  const prevBtn = lightbox.querySelector(".lightbox-prev");
  const nextBtn = lightbox.querySelector(".lightbox-next");
  let currentIndex = 0;
  let touchStartX = 0;
  let touchStartY = 0;

  function updateCounter() {
    if (counter) {
      counter.textContent = `${currentIndex + 1} / ${PROJECT_IMAGES.length}`;
    }
  }

  function show(index) {
    currentIndex = (index + PROJECT_IMAGES.length) % PROJECT_IMAGES.length;
    lightboxImg.src = PROJECT_IMAGES[currentIndex];
    lightboxImg.alt = `Tuinproject Neinders Hoveniers — foto ${currentIndex + 1}`;
    updateCounter();
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
  }

  function hide() {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    lightboxImg.src = "";
  }

  document.getElementById("gallery").addEventListener("click", (e) => {
    const item = e.target.closest(".gallery-item");
    if (!item) return;
    show(Number(item.dataset.index));
  });

  closeBtn.addEventListener("click", hide);
  prevBtn.addEventListener("click", () => show(currentIndex - 1));
  nextBtn.addEventListener("click", () => show(currentIndex + 1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target === lightboxStage) hide();
  });

  lightboxStage.addEventListener("click", (e) => {
    if (e.target === lightboxStage) hide();
  });

  lightboxImg.addEventListener("click", (e) => e.stopPropagation());

  lightboxStage.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  lightboxStage.addEventListener("touchend", (e) => {
    const deltaX = e.changedTouches[0].screenX - touchStartX;
    const deltaY = e.changedTouches[0].screenY - touchStartY;

    if (Math.abs(deltaX) < 50 || Math.abs(deltaY) > Math.abs(deltaX)) return;

    if (deltaX < 0) show(currentIndex + 1);
    else show(currentIndex - 1);
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") hide();
    if (e.key === "ArrowLeft") show(currentIndex - 1);
    if (e.key === "ArrowRight") show(currentIndex + 1);
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    feedback.textContent = "";
    feedback.className = "form-feedback";

    const fields = ["name", "email", "phone", "message"];
    let valid = true;

    fields.forEach((id) => {
      const input = document.getElementById(id);
      input.classList.remove("error");
      if (!input.value.trim()) {
        input.classList.add("error");
        valid = false;
      }
    });

    const email = document.getElementById("email");
    if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.classList.add("error");
      valid = false;
    }

    if (!valid) {
      feedback.textContent = "Vul alle verplichte velden correct in.";
      feedback.classList.add("error");
      return;
    }

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();
    const subject = encodeURIComponent("Contact via website — Neinders Hoveniers");
    const body = encodeURIComponent(
      `Naam: ${name}\nTelefoon: ${phone}\n\n${message}`
    );

    window.location.href = `mailto:info@neindershoveniers.nl?subject=${subject}&body=${body}`;

    feedback.textContent = "Bedankt! Uw e-mailprogramma wordt geopend om het bericht te verzenden.";
    feedback.classList.add("success");
    form.reset();
  });
}

initGallery();
initScrollReveal();
initHeader();
initLightbox();
initContactForm();
