const services = [
  {
    id: "health",
    number: "01",
    title: "Health Insurance",
    description: "Explore ways a health policy may help with eligible medical expenses.",
    icon: "✳",
    summary: "Health insurance is designed to help with eligible medical costs, subject to the policy's terms. Plans can differ in coverage, limits, waiting periods and provider networks.",
    consider: "People looking to plan for medical expenses for themselves or their family may want to understand the options available to them.",
    terms: ["Sum insured", "Waiting period", "Network hospital", "Co-payment", "Exclusions"],
    questions: ["What treatments and people are covered?", "Which waiting periods or limits apply?", "How does cashless or reimbursement service work?"]
  },
  {
    id: "life",
    number: "02",
    title: "Life Insurance",
    description: "Understand life cover options and the terms that shape them.",
    icon: "◌",
    summary: "Life insurance products may provide a benefit to a nominee if policy conditions are met. Some products combine protection with other features; details vary by product.",
    consider: "People who want to understand how a policy could fit into their family's longer-term financial plans may explore life insurance.",
    terms: ["Life assured", "Nominee", "Policy term", "Premium", "Maturity benefit"],
    questions: ["Who can be named as nominee?", "What events and exclusions are described in the policy?", "How do premiums and policy duration work?"]
  },
  {
    id: "term",
    number: "03",
    title: "Term Insurance",
    description: "Learn about protection-focused cover for a chosen policy term.",
    icon: "⌁",
    summary: "Term insurance is generally a form of life cover for a defined period. Any benefit depends on policy conditions, disclosures, eligibility and exclusions.",
    consider: "People assessing how their dependants might manage financial responsibilities may wish to discuss term cover with an authorized advisor.",
    terms: ["Sum assured", "Policy term", "Premium payment term", "Rider", "Underwriting"],
    questions: ["What information is needed for assessment?", "How are the policy term and premium payment term different?", "What optional benefits or exclusions apply?"]
  },
  {
    id: "vehicle",
    number: "04",
    title: "Vehicle Insurance",
    description: "Explore insurance options for cars, two-wheelers and other vehicles.",
    icon: "⌂",
    summary: "Vehicle policies may cover specified risks involving a vehicle, subject to the selected cover, applicable rules and policy conditions. Read the schedule and exclusions carefully.",
    consider: "Vehicle owners reviewing their current cover or looking to understand policy choices may want to compare the terms that apply to their vehicle.",
    terms: ["Own damage", "Third-party cover", "Deductible", "No-claim bonus", "IDV"],
    questions: ["What does this policy cover, and what is excluded?", "How are deductibles and insured value explained?", "What documents are needed if a claim occurs?"]
  },
  {
    id: "property",
    number: "05",
    title: "Property Insurance",
    description: "Get familiar with cover options for a home or its contents.",
    icon: "⌂",
    summary: "Property insurance may protect specified buildings or belongings against named risks. The items, events, limits and exclusions depend on the policy wording.",
    consider: "Homeowners, tenants or property holders who want to understand possible protection for a building or belongings may explore available products.",
    terms: ["Building cover", "Contents cover", "Insured value", "Named perils", "Deductible"],
    questions: ["Which property and belongings can be included?", "How is the insured value determined?", "What events, maintenance issues or exclusions are specified?"]
  },
  {
    id: "mutual-funds",
    number: "06",
    title: "Mutual Funds",
    description: "Learn the basics of pooled investments and their associated risks.",
    icon: "◫",
    summary: "A mutual fund pools money from investors and invests according to its stated objective. The value of investments can rise or fall; returns are not guaranteed.",
    consider: "People learning about investment choices may want to understand their goals, time horizon and risk tolerance before considering any investment.",
    terms: ["NAV", "Risk level", "Expense ratio", "SIP", "Redemption"],
    questions: ["What is the fund's objective and risk level?", "What fees, taxes or exit conditions may apply?", "Is the investment aligned with your own goals and time horizon?"]
  }
];

const galleryItems = [
  {
    number: "01",
    period: "FY 2019–20",
    title: "VIP Club membership",
    caption: "Star Health Insurance recognised his performance in Total and Fresh Health Insurance business during FY 2018–19 through VIP Club membership for FY 2019–20.",
    alt: "Star Health Insurance VIP Club certificate awarded to V. Chandra Mohan for FY 2019–20.",
    image: "assets/certificates/star-health-vip-club-2019-20.jpeg"
  },
  {
    number: "02",
    period: "FY 2022–23",
    title: "ZM Club membership",
    caption: "ZM Club membership for FY 2022–23 recognised outstanding performance in total and fresh health insurance business during that year.",
    alt: "Star Health Insurance ZM Club certificate awarded to V. Chandra Mohan for FY 2022–23.",
    image: "assets/certificates/star-health-zm-club-2022-23.jpeg"
  },
  {
    number: "03",
    period: "FY 2021–22",
    title: "Star Club membership",
    caption: "Star Health Insurance recognised outstanding Total and Health Insurance business performance during FY 2020–21 with Star Club membership for FY 2021–22.",
    alt: "Star Health Insurance Star Club certificate awarded to V. Chandra Mohan for FY 2021–22.",
    image: "assets/certificates/star-health-star-club-2021-22.jpeg"
  }
];

function renderServices() {
  const grid = document.querySelector("#service-grid");
  const select = document.querySelector("#visitor-service");
  services.forEach((service) => {
    const card = document.createElement("a");
    card.className = "service-card";
    card.href = `#service-${service.id}`;
    card.addEventListener("click", () => {
      document.querySelector(`#service-${service.id}`).open = true;
    });
    card.innerHTML = `<span class="service-card-top"><span class="service-icon" aria-hidden="true">${service.icon}</span><span class="service-number">${service.number}</span></span><h3>${service.title}</h3><p>${service.description}</p><span class="service-card-link">Explore this service <span aria-hidden="true">↗</span></span>`;
    grid.append(card);

    const option = document.createElement("option");
    option.value = service.title;
    option.textContent = service.title;
    select.append(option);
  });
}

function renderDetails() {
  const list = document.querySelector("#detail-list");
  services.forEach((service) => {
    const article = document.createElement("details");
    article.className = "detail-card";
    article.id = `service-${service.id}`;
    article.innerHTML = `
      <summary class="detail-toggle">
        <span class="detail-number">${service.number}</span>
        <span class="detail-toggle-heading"><span class="detail-kicker">Service overview</span><h3>${service.title}</h3></span>
        <span class="detail-chevron" aria-hidden="true">↓</span>
      </summary>
      <div class="detail-main">
        <p class="detail-summary">${service.summary}</p>
        <div class="detail-columns">
          <div><h4>Who may consider it?</h4><p>${service.consider}</p></div>
          <div><h4>Common terms</h4><ul class="term-list">${service.terms.map((term) => `<li>${term}</li>`).join("")}</ul></div>
          <div><h4>Questions to discuss</h4><ul>${service.questions.map((question) => `<li>${question}</li>`).join("")}</ul></div>
        </div>
        <a class="text-link detail-cta" href="#contact" data-service="${service.title}">Contact us about ${service.title.toLowerCase()} <span aria-hidden="true">↗</span></a>
      </div>`;
    article.querySelector("summary").addEventListener("click", (event) => {
      event.preventDefault();
      article.open = !article.open;
    });
    list.append(article);
  });
}

function renderGallery() {
  const list = document.querySelector("#gallery-list");
  galleryItems.forEach((item, index) => {
    const row = document.createElement("article");
    row.className = `gallery-row${index % 2 ? " gallery-row-reverse" : ""}`;
    row.innerHTML = `
      <figure class="gallery-photo">
        <img src="${item.image}" alt="${item.alt}" loading="lazy">
        <span class="gallery-image-number">${item.number}</span>
      </figure>
      <div class="gallery-caption"><span class="gallery-caption-number">${item.number} / ${item.period}</span><h3>${item.title}</h3><p>${item.caption}</p></div>`;
    list.append(row);
  });
}

function renderPartners() {
  const partners = window.CM_PARTNERS || [];
  const track = document.querySelector("#partner-track");
  const footer = document.querySelector("#footer-partners");
  const marquee = document.createElement("div");
  marquee.className = "partner-marquee";
  const primarySet = document.createElement("div");
  primarySet.className = "partner-set";
  primarySet.setAttribute("role", "list");
  const duplicateSet = document.createElement("div");
  duplicateSet.className = "partner-set";
  duplicateSet.setAttribute("aria-hidden", "true");

  partners.forEach((partner, index) => {
    const card = document.createElement("details");
    card.className = "partner-card";
    card.setAttribute("role", "listitem");
    const logo = partner.logo ? `<img class="partner-logo" src="${partner.logo}" alt="">` : "";
    card.innerHTML = `
      <summary>
        <span class="partner-card-index">0${index + 1}</span>
        <span class="partner-card-brand">${logo}</span>
        <span class="partner-card-name">${partner.name}</span>
        <span class="partner-card-category">${partner.category}</span>
        <span class="partner-card-more" aria-hidden="true">+</span>
      </summary>
      <p>${partner.description}</p>`;
    const summary = card.querySelector("summary");
    summary.addEventListener("click", (event) => {
      if (event.detail > 0 && card.open && matchMedia("(hover: hover)").matches) {
        event.preventDefault();
      }
    });
    summary.addEventListener("keydown", (event) => {
      if (card.open && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
      }
    });
    card.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") card.open = true;
    });
    card.addEventListener("pointerleave", () => {
      if (!card.contains(document.activeElement)) card.open = false;
    });
    card.addEventListener("focusin", () => {
      card.open = true;
    });
    card.addEventListener("focusout", (event) => {
      if (!card.contains(event.relatedTarget)) card.open = false;
    });
    primarySet.append(card);

    const duplicate = document.createElement("div");
    duplicate.className = "partner-card partner-card-static";
    duplicate.innerHTML = `
      <span class="partner-card-index">0${index + 1}</span>
      <span class="partner-card-brand">${logo}</span>
      <span class="partner-card-name">${partner.name}</span>
      <span class="partner-card-category">${partner.category}</span>`;
    duplicateSet.append(duplicate);

    const name = document.createElement("span");
    name.textContent = partner.name;
    footer.append(name);
  });

  marquee.append(duplicateSet, primarySet);
  track.append(marquee);
}

function setupInteractions() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    toggle.querySelector(".sr-only").textContent = expanded ? "Open navigation menu" : "Close navigation menu";
    nav.classList.toggle("is-open", !expanded);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.querySelector(".sr-only").textContent = "Open navigation menu";
    }
  });

  document.querySelectorAll(".carousel-arrow").forEach((button) => {
    button.addEventListener("click", () => {
      const direction = Number(button.dataset.scroll);
      const track = document.querySelector("#partner-track");
      track.scrollBy({ left: direction * Math.min(track.clientWidth * 0.75, 440), behavior: "smooth" });
      track.focus({ preventScroll: true });
    });
  });
  document.querySelector("#partner-track").addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    event.currentTarget.scrollBy({
      left: (event.key === "ArrowRight" ? 1 : -1) * Math.min(event.currentTarget.clientWidth * 0.75, 440),
      behavior: "smooth"
    });
  });

  document.querySelector("#detail-list").addEventListener("click", (event) => {
    const link = event.target.closest("[data-service]");
    if (!link) return;
    document.querySelector("#visitor-service").value = link.dataset.service;
  });

  document.querySelector("#inquiry-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      `Hello, my name is ${data.get("name")}.`,
      `My phone or email: ${data.get("contact")}`,
      `Service of interest: ${data.get("service") || "Not specified"}`,
      "",
      "Message:",
      data.get("message")
    ].join("\n");
    document.querySelector("#form-status").textContent = "WhatsApp will open with the inquiry prepared. Please review and tap Send there.";
    window.location.href = `https://wa.me/919849235895?text=${encodeURIComponent(message)}`;
  });

  document.querySelector("#current-year").textContent = new Date().getFullYear();
}

renderServices();
renderDetails();
renderGallery();
renderPartners();
setupInteractions();
