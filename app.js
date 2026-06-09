/**
 * app.js - Portfolio Hiori Urbano
 * MÓDULO CENTRAL DE INTERACCIONES
 * 
 * Funcionalidades:
 * 1. Revelaciones de Scroll (Intersection Observer API)
 * 2. Carrusel de Proyectos Interactivo (con auto-focus al entrar en viewport)
 * 3. Tabs de Soluciones
 * 4. Modal de Contacto (con WhatsApp Checkout)
 */

// ========================================================================
// 1. SCROLL REVEAL (Intersection Observer)
// ========================================================================
const revealElements = document.querySelectorAll('.reveal');

const revealOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1,
};

const revealCallback = (entries, observer) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${index * 0.08}s`;
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
        }
    });
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
revealElements.forEach(el => revealObserver.observe(el));


// ========================================================================
// 2. EXPLORADOR DE PROYECTOS INTERACTIVO (DESKTOP & MOBILE MODAL)
// ========================================================================
const projectsData = [
    {
        name: "Injoe Agencia",
        url: "injoeagencia.com",
        fullUrl: "https://injoeagencia.com/",
        cat: "Marketing & Advertising Agency",
        desc: "Agencia de marketing y publicidad digital. Ecosistema web multi-marca desarrollado con código puro para rendimiento extremo y control absoluto de branding."
    },
    {
        name: "Injoe Dental",
        url: "injoedental.com",
        fullUrl: "https://injoedental.com/",
        cat: "Dental Services Website",
        desc: "Sitio web y plataforma de conversión para servicios dentales. Diseño limpio y enfocado en la conversión de pacientes, optimizado para búsquedas locales y velocidad de carga."
    },
    {
        name: "Injoe Fundación",
        url: "injoe-fundacion.injoecenter.com",
        fullUrl: "https://injoe-fundacion.injoecenter.com/",
        cat: "Social Impact Foundation Website",
        desc: "Plataforma digital para la fundación de impacto social de Injoe. Diseñada para inspirar confianza, comunicar transparencia y coordinar esfuerzos de impacto comunitario."
    },
    {
        name: "Injoe Studio",
        url: "injoestudio.com",
        fullUrl: "https://injoestudio.com/",
        cat: "Creative Studio Website",
        desc: "Estudio creativo digital. Interacciones dinámicas, tipografía audaz y animaciones a medida que redefinen la presencia digital de marcas de alta gama."
    },
    {
        name: "Injoe Store",
        url: "injoestore.com",
        fullUrl: "https://injoestore.com/",
        cat: "E-Commerce Landing Experience",
        desc: "Experiencia de e-commerce y landing de conversión de alta velocidad. Optimizada para embudos de ventas eficientes y una navegación fluida sin fricciones."
    }
];

// Desktop Explorer Selectors
const projListItems = document.querySelectorAll('.proj-list-item');
const projPreviewImg = document.getElementById('projPreviewImg');
const projPreviewLoader = document.getElementById('projPreviewLoader');
const projBrowserUrl = document.getElementById('projBrowserUrl');
const projInfoName = document.getElementById('projInfoName');
const projInfoDesc = document.getElementById('projInfoDesc');
const projVisitBtn = document.getElementById('projVisitBtn');

function switchProject(index) {
    const proj = projectsData[index];
    if (!proj) return;

    // Show loading spinner
    if (projPreviewLoader) projPreviewLoader.classList.add('active');

    // Update list items visual state
    projListItems.forEach((item, idx) => {
        if (idx === index) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Start preloading preview image
    const imgUrl = proj.name === "Injoe Agencia" 
        ? "assets/injoe_agencia.png" 
        : `https://image.thum.io/get/width/1200/crop/800/${proj.fullUrl}`;
    const tempImg = new Image();
    tempImg.onload = () => {
        if (projPreviewImg) {
            projPreviewImg.src = imgUrl;
            projPreviewImg.alt = `Vista previa de ${proj.name}`;
        }
        if (projPreviewLoader) projPreviewLoader.classList.remove('active');
    };
    tempImg.src = imgUrl;

    // Update text content and link
    if (projBrowserUrl) projBrowserUrl.textContent = proj.url;
    if (projInfoName) projInfoName.textContent = proj.name;
    if (projInfoDesc) projInfoDesc.textContent = proj.desc;
    if (projVisitBtn) {
        projVisitBtn.href = proj.fullUrl;
    }
}

// Bind desktop events
projListItems.forEach((item, idx) => {
    // Click to select
    item.addEventListener('click', () => switchProject(idx));
    
    // Hover to trigger explorer active feel
    item.addEventListener('mouseenter', () => {
        const browser = document.querySelector('.proj-browser');
        if (browser) browser.classList.add('active');
    });
    
    item.addEventListener('mouseleave', () => {
        const browser = document.querySelector('.proj-browser');
        if (browser) browser.classList.remove('active');
    });
});

// Mobile Modal Selectors
const projMobileCards = document.querySelectorAll('.proj-mobile-card');
const projModal = document.getElementById('projModal');
const projModalClose = document.getElementById('projModalClose');
const projModalOverlay = document.getElementById('projModalOverlay');
const projModalImg = document.getElementById('projModalImg');
const projModalUrl = document.getElementById('projModalUrl');
const projModalCat = document.getElementById('projModalCat');
const projModalName = document.getElementById('projModalName');
const projModalDesc = document.getElementById('projModalDesc');
const projModalVisit = document.getElementById('projModalVisit');

function openMobileModal(index) {
    const proj = projectsData[index];
    if (!proj || !projModal) return;

    // Set content
    if (projModalImg) {
        projModalImg.src = proj.name === "Injoe Agencia" 
            ? "assets/injoe_agencia.png" 
            : `https://image.thum.io/get/width/800/crop/800/${proj.fullUrl}`;
        projModalImg.alt = `Vista previa de ${proj.name}`;
    }
    if (projModalUrl) projModalUrl.textContent = proj.url;
    if (projModalCat) projModalCat.textContent = proj.cat;
    if (projModalName) projModalName.textContent = proj.name;
    if (projModalDesc) projModalDesc.textContent = proj.desc;
    if (projModalVisit) projModalVisit.href = proj.fullUrl;

    // Show modal
    projModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileModal() {
    if (projModal) {
        projModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Bind mobile events
projMobileCards.forEach((card) => {
    const index = parseInt(card.getAttribute('data-index'), 10);
    const btn = card.querySelector('.pmc-preview-btn');
    
    if (btn) {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openMobileModal(index);
        });
    }
    
    // Also tap card itself opens modal
    card.addEventListener('click', () => {
        openMobileModal(index);
    });
});

if (projModalClose) projModalClose.addEventListener('click', closeMobileModal);
if (projModalOverlay) projModalOverlay.addEventListener('click', closeMobileModal);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileModal();
});


// ========================================================================
// 3. TABS DE SOLUCIONES INTERACTIVAS
// ========================================================================
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');

        // Desactivar todos los tabs y contenidos
        tabButtons.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
        });
        tabContents.forEach(content => {
            content.style.display = 'none';
            content.classList.remove('active');
        });

        // Activar el tab y contenido seleccionados
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        const targetContent = document.getElementById(targetTab);
        if (targetContent) {
            targetContent.style.display = 'block';
            targetContent.classList.add('active');
        }
    });
});


// ========================================================================
// 4. MODAL DE CONTACTO / WHATSAPP CHECKOUT
// ========================================================================
const contactModal = document.getElementById('contactModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const openModalBtns = document.querySelectorAll('.btn-open-modal');
const intakeForm = document.getElementById('intakeForm');

// Abrir Modal
openModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        contactModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Cerrar Modal (botón X)
if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
}

// Cerrar Modal (click en overlay)
if (contactModal) {
    contactModal.querySelector('.modal-overlay').addEventListener('click', closeModal);
}

// Cerrar Modal (tecla Escape)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactModal.classList.contains('active')) {
        closeModal();
    }
});

function closeModal() {
    contactModal.classList.remove('active');
    document.body.style.overflow = '';
}

// WHATSAPP CHECKOUT: Genera mensaje estructurado al enviar formulario
if (intakeForm) {
    intakeForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('clientName').value;
        const company = document.getElementById('clientCompany').value;
        const service = document.getElementById('clientService').value;
        const budget = document.getElementById('clientBudget').value;
        const lang = document.getElementById('clientLang').value;
        const details = document.getElementById('clientDetails').value;

        // Construir mensaje de WhatsApp estructurado
        const message = encodeURIComponent(
            `🚀 *NUEVA CONSULTA DE PROYECTO - HIORI URBANO PORTFOLIO*\n\n` +
            `👤 *Nombre/Marca:* ${name}\n` +
            `🌐 *Empresa/Web:* ${company || 'No especificado'}\n` +
            `📋 *Plan Requerido:* ${service}\n` +
            `💰 *Presupuesto Estimado:* ${budget}\n` +
            `🌍 *Idioma de Preferencia:* ${lang === 'es' ? 'Español' : 'Inglés'}\n` +
            `📝 *Detalles del Desafío:*\n${details || 'No especificado'}\n\n` +
            `---\n*Generado automáticamente desde el Portfolio de Hiori Urbano*`
        );

        const whatsappURL = `https://wa.me/573137130750?text=${message}`;
        window.open(whatsappURL, '_blank');
        closeModal();
    });
}


// ========================================================================
// 5. EXPERIENCIAS INTERACTIVAS - CONTROL DE CAROUSEL & DEMOS
// ========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // ── 5.1 CAROUSEL NAVIGATION & GESTURES ──
    const track = document.getElementById("demosCarouselTrack");
    const prevBtn = document.getElementById("demoPrevBtn");
    const nextBtn = document.getElementById("demoNextBtn");
    const progressBar = document.getElementById("demoProgressBar");

    if (!track) return;

    // Update Progress Bar
    function updateProgress() {
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (maxScroll <= 0) return;
        const scrollPct = (track.scrollLeft / maxScroll) * 100;
        if (progressBar) {
            progressBar.style.width = `${Math.max(12.5, scrollPct)}%`;
        }
    }
    track.addEventListener("scroll", updateProgress);

    // Button Scroll
    const slideWidth = 360 + 40; // width + gap
    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            track.scrollBy({ left: -slideWidth, behavior: "smooth" });
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            track.scrollBy({ left: slideWidth, behavior: "smooth" });
        });
    }

    // Drag-to-Scroll support
    let isDown = false;
    let startX;
    let scrollLeft;

    track.addEventListener("mousedown", (e) => {
        isDown = true;
        track.classList.add("active");
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
    });

    track.addEventListener("mouseleave", () => {
        isDown = false;
        track.classList.remove("active");
    });

    track.addEventListener("mouseup", () => {
        isDown = false;
        track.classList.remove("active");
    });

    track.addEventListener("mousemove", (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 2; // scroll speed multiplier
        track.scrollLeft = scrollLeft - walk;
    });


    // ── 5.2 DEMO 01: PRODUCT SELECTOR & CART ──
    const mainImg = document.getElementById("pdMainImg");
    const thumbs = document.querySelectorAll(".pd-thumb");
    const variants = document.querySelectorAll(".pd-variant");
    const qtyVal = document.getElementById("pdQtyVal");
    const qtyInc = document.getElementById("pdQtyInc");
    const qtyDec = document.getElementById("pdQtyDec");
    const cartBtn = document.getElementById("pdCartBtn");

    thumbs.forEach(t => {
        t.addEventListener("click", () => {
            thumbs.forEach(thumb => thumb.classList.remove("active"));
            t.classList.add("active");
            if (mainImg) mainImg.textContent = t.getAttribute("data-img");
        });
    });

    variants.forEach(v => {
        v.addEventListener("click", () => {
            variants.forEach(vr => vr.classList.remove("active"));
            v.classList.add("active");
        });
    });

    if (qtyInc && qtyVal) {
        qtyInc.addEventListener("click", () => {
            let current = parseInt(qtyVal.textContent, 10);
            if (current < 10) qtyVal.textContent = current + 1;
        });
    }
    if (qtyDec && qtyVal) {
        qtyDec.addEventListener("click", () => {
            let current = parseInt(qtyVal.textContent, 10);
            if (current > 1) qtyVal.textContent = current - 1;
        });
    }

    if (cartBtn) {
        cartBtn.addEventListener("click", () => {
            cartBtn.textContent = "Añadiendo...";
            cartBtn.style.backgroundColor = "var(--accent)";
            setTimeout(() => {
                cartBtn.textContent = "¡Añadido! ✓";
                setTimeout(() => {
                    cartBtn.textContent = "Añadir al Carrito";
                    cartBtn.style.backgroundColor = "";
                }, 2000);
            }, 1000);
        });
    }


    // ── 5.3 DEMO 02: FOLLOW BUTTON ──
    const followBtn = document.getElementById("socialFollowBtn");
    const followers = document.getElementById("socialFollowers");
    if (followBtn && followers) {
        followBtn.addEventListener("click", () => {
            if (followBtn.classList.contains("active")) {
                followBtn.classList.remove("active");
                followBtn.textContent = "Seguir";
                followers.textContent = "14.8k";
            } else {
                followBtn.classList.add("active");
                followBtn.textContent = "Siguiendo";
                followers.textContent = "14.9k";
            }
        });
    }


    // ── 5.4 DEMO 03: PRICING TOGGLE ──
    const pricingToggle = document.getElementById("pricingToggle");
    const pricingVal = document.getElementById("pricingVal");
    const pricingPeriod = document.getElementById("pricingPeriod");
    if (pricingToggle && pricingVal && pricingPeriod) {
        pricingToggle.addEventListener("change", () => {
            if (pricingToggle.checked) {
                pricingVal.textContent = "232";
                pricingPeriod.textContent = "/año";
            } else {
                pricingVal.textContent = "29";
                pricingPeriod.textContent = "/mes";
            }
        });
    }


    // ── 5.5 DEMO 04: DASHBOARD CHART ──
    const dashBars = document.querySelectorAll(".dash-bar");
    const dashTooltip = document.getElementById("dashTooltip");
    dashBars.forEach(bar => {
        bar.addEventListener("mouseenter", () => {
            if (dashTooltip) {
                dashTooltip.textContent = `Ventas: ${bar.getAttribute("data-val")}`;
                dashTooltip.style.color = "var(--accent-hover)";
            }
        });
        bar.addEventListener("mouseleave", () => {
            if (dashTooltip) {
                dashTooltip.textContent = "Pasa el mouse sobre las barras";
                dashTooltip.style.color = "";
            }
        });
    });


    // ── 5.6 DEMO 05: BOOKING APPOINTMENT ──
    const calDays = document.querySelectorAll(".cal-day");
    const slotBtns = document.querySelectorAll(".slot-btn");
    const confirmBtn = document.getElementById("bookingConfirmBtn");

    calDays.forEach(day => {
        day.addEventListener("click", () => {
            calDays.forEach(d => d.classList.remove("active"));
            day.classList.add("active");
        });
    });

    slotBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            slotBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
        });
    });

    if (confirmBtn) {
        confirmBtn.addEventListener("click", () => {
            const activeDay = document.querySelector(".cal-day.active")?.textContent;
            const activeSlot = document.querySelector(".slot-btn.active")?.textContent;
            confirmBtn.textContent = "Reservando...";
            setTimeout(() => {
                confirmBtn.textContent = `Cita el ${activeDay} a las ${activeSlot} ✓`;
                setTimeout(() => {
                    confirmBtn.textContent = "Confirmar Cita";
                }, 3000);
            }, 1000);
        });
    }


    // ── 5.7 DEMO 06: TESTIMONIAL SYSTEM ──
    const reviewSlides = document.querySelectorAll(".review-slide");
    const reviewDots = document.querySelectorAll(".review-dot");

    reviewDots.forEach(dot => {
        dot.addEventListener("click", () => {
            const index = dot.getAttribute("data-index");
            reviewDots.forEach(d => d.classList.remove("active"));
            dot.classList.add("active");

            reviewSlides.forEach(slide => {
                if (slide.getAttribute("data-slide") === index) {
                    slide.style.display = "block";
                    slide.classList.add("active");
                } else {
                    slide.style.display = "none";
                    slide.classList.remove("active");
                }
            });
        });
    });


    // ── 5.8 DEMO 07: BEFORE/AFTER SLIDER ──
    const baSlider = document.getElementById("baSlider");
    const baAfter = document.getElementById("baAfter");
    const baHandle = document.getElementById("baHandle");

    if (baSlider && baAfter && baHandle) {
        function setSliderPosition(x) {
            const rect = baSlider.getBoundingClientRect();
            let pos = ((x - rect.left) / rect.width) * 100;
            pos = Math.max(5, Math.min(95, pos)); // clamp between 5% and 95%
            baAfter.style.width = `${pos}%`;
            baHandle.style.left = `${pos}%`;
        }

        baSlider.addEventListener("mousemove", (e) => {
            setSliderPosition(e.clientX);
        });

        baSlider.addEventListener("touchmove", (e) => {
            if (e.touches && e.touches[0]) {
                setSliderPosition(e.touches[0].clientX);
            }
        });
    }


    // ── 5.9 DEMO 08: AI ASSISTANT CHATBOT ──
    const aiChatScreen = document.getElementById("aiChatScreen");
    const promptBtns = document.querySelectorAll(".ai-prompt-btn");

    const responses = {
        "¿Cuál es tu tarifa?": "Mis planes web corporativos inician en $200 USD y los personalizo según el alcance técnico.",
        "¿Cómo iniciamos?": "Haciendo clic en [ Iniciar Mi Plan ] al final de esta página para agendar una consultoría técnica por WhatsApp."
    };

    promptBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const msg = btn.getAttribute("data-msg");
            if (!aiChatScreen || !msg) return;

            // User Message
            const userBubble = document.createElement("div");
            userBubble.className = "ai-msg user";
            userBubble.textContent = msg;
            aiChatScreen.appendChild(userBubble);
            aiChatScreen.scrollTop = aiChatScreen.scrollHeight;

            // Disable buttons temporarily
            promptBtns.forEach(b => b.disabled = true);

            // Typing bot message
            const typingBubble = document.createElement("div");
            typingBubble.className = "ai-msg bot";
            typingBubble.textContent = "Escribiendo...";
            setTimeout(() => {
                aiChatScreen.appendChild(typingBubble);
                aiChatScreen.scrollTop = aiChatScreen.scrollHeight;

                setTimeout(() => {
                    typingBubble.textContent = responses[msg] || "Entendido, resolveré tu consulta pronto.";
                    promptBtns.forEach(b => b.disabled = false);
                    aiChatScreen.scrollTop = aiChatScreen.scrollHeight;
                }, 1000);
            }, 300);
        });
    });
});
