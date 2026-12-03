/* ==========================================
   mmerinodev Portfolio - JavaScript
   Clean i18n implementation with data-i18n attributes
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // carousels and lightbox triggers first, so the language pass can label them
    initCarousels();
    initImageLightbox();
    initLanguageToggle();
    initMobileMenu();
    initSmoothScroll();
    initScrollReveal();
    initNavbarScroll();
});

/* ==========================================
   Translations - Centralized Object
   ========================================== */
const translations = {
    en: {
        // Navigation
        skip_link: 'Skip to projects',
        nav_about: 'About',
        nav_projects: 'Projects',
        nav_skills: 'Skills',
        nav_contact: 'Contact',
        nav_cv: 'CV',

        // Hero
        hero_subtitle: 'Software Engineer | AI & Backend Systems',
        hero_description: 'Building software solutions, intelligent systems and AI-powered applications, from backend architecture and databases to custom RAG pipelines, security and testing.',
        btn_view_projects: 'View Projects',
        btn_get_in_touch: 'Get in Touch',

        // Projects
        projects_title: 'Projects',
        category_featured: 'Featured Project',
        category_software: 'Software Development',
        category_ml: 'ML & Data',
        label_problem: 'Problem:',
        label_approach: 'Approach:',
        label_results: 'Results:',
        btn_view_code: 'View Code',
        private_repo: 'Private repository. Code walkthrough available on request.',

        // Featured: NexaKnow
        nk_tagline: 'Built from scratch. Engineered for enterprise.',
        nk_title: 'NexaKnow — Secure Enterprise AI Copilot',
        nk_summary: 'An enterprise AI copilot that answers questions from internal company documents, grounded in and citing only the documents each user is permitted to read. I designed and developed its Retrieval-Augmented Generation (RAG) pipeline from scratch, without LangChain or LlamaIndex.',
        nk_note: 'OpenAI models provide the embeddings and text generation. Document processing, chunking, retrieval, ranking, permission filtering and answer validation are custom implementations.',
        nk_pipeline_title: 'How the RAG pipeline works',
        nk_step1_name: 'Ingest',
        nk_step1_desc: 'Text extracted from PDF, DOCX, XLSX, PPTX, TXT and CSV, keeping page, section, sheet and slide locations for citations.',
        nk_step2_name: 'Chunk',
        nk_step2_desc: 'Heading-aware chunking: numbered headings stay with their content, even across PDF page breaks.',
        nk_step3_name: 'Index',
        nk_step3_desc: 'Embeddings stored in PostgreSQL with pgvector, alongside a full-text index of each chunk.',
        nk_step4_name: 'Retrieve',
        nk_step4_desc: 'Hybrid search over authorised documents only: vector similarity plus full-text matching of exact codes, merged with Reciprocal Rank Fusion.',
        nk_step5_name: 'Rank',
        nk_step5_desc: 'Evidence threshold, then exact code matches first and similarity next. Follow-ups are also searched with the previous question, discounted so an old topic does not crowd out the new one.',
        nk_step6_name: 'Answer & validate',
        nk_step6_desc: 'The LLM answers from numbered sources, treated as untrusted input. Every cited figure, code and quoted passage is checked against its source, or the answer is refused.',
        nk_security_label: 'Enterprise security',
        nk_security1: 'Deny-by-default document access rules by role, department or user, where a deny always overrides an allow',
        nk_security2: 'Permissions re-checked inside the retrieval query, and answers hidden once a source document is no longer accessible',
        nk_security3: 'Clerk authentication with role-based access control (super admin, manager, employee)',
        nk_security4: 'Audit log of sensitive actions, including refused ones, with CSV and Excel export',
        nk_security5: 'Upload validation and ClamAV malware scanning',
        nk_quality_label: 'Quality engineering',
        nk_quality1: '700+ automated backend tests (pytest)',
        nk_quality2: 'Tests for chunking, hybrid retrieval, ranking, conversation history and citation validation',
        nk_quality3: 'Ports-and-adapters architecture, with the LLM and embedding providers behind interfaces',
        nk_quality4: 'Design decisions documented as Architecture Decision Records',

        // Project 1: Warehouse Inventory
        proj1_title: 'Warehouse Inventory Management System',
        proj1_context: 'Inservio Home · Sydney, Australia',
        proj1_problem: 'Replacing manual Excel-based inventory tracking in a pharmaceutical cold-chain warehouse with software that enables real-time stock monitoring, order tracking and low-stock alerts.',
        proj1_approach: 'Full-stack TypeScript application: React front end, Express REST API, SQLite with Drizzle ORM, and session authentication with role-based permissions.',
        proj1_result1: 'Real-time tracking',
        proj1_result2: 'Weekly reports',
        proj1_result3: 'Role-based admin system',

        // Project 2: Soil Fertility
        proj2_title: 'Soil Fertility Prediction',
        proj2_problem: 'Predict soil fertility from chemical properties.',
        proj2_approach: 'Random Forest with GridSearchCV tuning and cross-validation.',
        proj2_result1: '~91% accuracy',
        proj2_result2: 'Stable across folds',
        proj2_result3: 'Key: N, P, pH, Cu',

        // Project 3: Time Series
        proj3_title: 'Time Series Forecasting',
        proj3_problem: 'Predict future values from time series data.',
        proj3_approach: 'Naive Forecasting and Simple Moving Average with MAE evaluation.',
        proj3_result1: 'Multiple methods compared',
        proj3_result2: 'MAE evaluation',
        proj3_result3: 'Visual trend analysis',

        // Skills
        skills_title: 'My Skills',
        skills_subtitle: 'Technologies and practices used in my projects',
        skills_languages: 'Programming Languages',
        skills_backend: 'Backend Engineering',
        skills_ai: 'AI Engineering',
        skills_databases: 'Databases',
        skills_frontend: 'Frontend Engineering',
        skills_tools: 'Infrastructure & Tools',
        skills_se: 'Software Engineering',
        skills_data: 'Data & Machine Learning',
        skill_rag: 'Retrieval-Augmented Generation (RAG)',
        skill_llm: 'LLM Integration',
        skill_semantic: 'Semantic & Vector Search',
        skill_hybrid: 'Hybrid Search',
        skill_prompt: 'Prompt Engineering',
        skill_docproc: 'Document Processing',
        skill_api: 'API Design',
        skill_arch: 'Ports & Adapters Architecture',
        skill_auth: 'Authentication & Authorization',
        skill_testing: 'Automated Testing (pytest)',
        skill_secure: 'Secure Application Development',

        // Contact
        contact_title: 'Get in Touch',
        contact_subtitle: "Let's work together",
        contact_text: "I'm open to Software Engineering, AI Engineering and Backend Engineering opportunities in Australia, Chile, Europe or remote. Feel free to reach out!",
        contact_cv_link: 'View CV',

        // Image descriptions
        alt_nk1: 'NexaKnow Copilot answering a question about a procedure, with a numbered citation linking to page 4 of the source document',
        alt_nk2: 'NexaKnow dashboard showing accessible documents, approval status and recently added files',
        alt_nk3: 'NexaKnow knowledge base listing approved documents by department, available to the Copilot',
        alt_nk4: 'NexaKnow document upload form with malware scanning notice and deny-by-default access rules',
        alt_nk5: 'NexaKnow audit log with filters by outcome, action, period, person and department',
        alt_wims1: 'Warehouse inventory dashboard',
        alt_wims2: 'Inventory list with stock levels',
        alt_wims3: 'Order tracking screen',
        alt_wims4: 'Operational reports screen',
        alt_wims5: 'Add inventory item form',
        alt_soil: 'Feature importance chart for the soil fertility model',
        alt_ts: 'Naive forecast compared with actual time series values',

        // Accessibility labels
        aria_prev: 'Previous screenshot',
        aria_next: 'Next screenshot',
        aria_slide: 'Show screenshot',
        aria_expand: 'View screenshot full size',

        // Footer
        footer_text: '© 2026 mmerinodev. All rights reserved.'
    },
    es: {
        // Navigation
        skip_link: 'Ir a proyectos',
        nav_about: 'Sobre Mí',
        nav_projects: 'Proyectos',
        nav_skills: 'Habilidades',
        nav_contact: 'Contacto',
        nav_cv: 'CV',

        // Hero
        hero_subtitle: 'Ingeniero de Software | IA y Sistemas Backend',
        hero_description: 'Construyo soluciones de software, sistemas inteligentes y aplicaciones impulsadas por IA: desde la arquitectura backend y las bases de datos hasta pipelines RAG a medida, seguridad y testing.',
        btn_view_projects: 'Ver Proyectos',
        btn_get_in_touch: 'Contáctame',

        // Projects
        projects_title: 'Proyectos',
        category_featured: 'Proyecto Destacado',
        category_software: 'Desarrollo de Software',
        category_ml: 'ML & Datos',
        label_problem: 'Problema:',
        label_approach: 'Enfoque:',
        label_results: 'Resultados:',
        btn_view_code: 'Ver Código',
        private_repo: 'Repositorio privado. Revisión del código disponible a pedido.',

        // Featured: NexaKnow
        nk_tagline: 'Construido desde cero. Diseñado para la empresa.',
        nk_title: 'NexaKnow — Copiloto de IA Empresarial Seguro',
        nk_summary: 'Un copiloto de IA empresarial que responde preguntas a partir de documentos internos de la empresa, basándose y citando solo los documentos que cada usuario tiene permiso para leer. Diseñé y desarrollé su pipeline de Generación Aumentada por Recuperación (RAG) desde cero, sin LangChain ni LlamaIndex.',
        nk_note: 'Los modelos de OpenAI proveen los embeddings y la generación de texto. El procesamiento de documentos, el chunking, la recuperación, el ranking, el filtrado por permisos y la validación de respuestas son implementaciones propias.',
        nk_pipeline_title: 'Cómo funciona el pipeline RAG',
        nk_step1_name: 'Ingesta',
        nk_step1_desc: 'Extracción de texto de PDF, DOCX, XLSX, PPTX, TXT y CSV, conservando página, sección, hoja y diapositiva para las citas.',
        nk_step2_name: 'Chunking',
        nk_step2_desc: 'Chunking consciente de encabezados: los títulos numerados se mantienen junto a su contenido, incluso entre páginas de un PDF.',
        nk_step3_name: 'Indexación',
        nk_step3_desc: 'Embeddings almacenados en PostgreSQL con pgvector, junto a un índice de texto completo de cada fragmento.',
        nk_step4_name: 'Recuperación',
        nk_step4_desc: 'Búsqueda híbrida solo sobre documentos autorizados: similitud vectorial más coincidencia de texto completo para códigos exactos, combinadas con Reciprocal Rank Fusion.',
        nk_step5_name: 'Ranking',
        nk_step5_desc: 'Umbral de evidencia, luego coincidencias exactas de código primero y similitud después. Las preguntas de seguimiento también se buscan junto a la pregunta anterior, con un descuento para que el tema previo no desplace al nuevo.',
        nk_step6_name: 'Respuesta y validación',
        nk_step6_desc: 'El LLM responde a partir de fuentes numeradas, tratadas como entrada no confiable. Cada cifra, código y pasaje citado se verifica contra su fuente; si no, la respuesta se rechaza.',
        nk_security_label: 'Seguridad empresarial',
        nk_security1: 'Reglas de acceso a documentos denegadas por defecto, por rol, departamento o usuario; una denegación siempre prevalece sobre un permiso',
        nk_security2: 'Permisos verificados de nuevo dentro de la consulta de recuperación, y respuestas ocultas cuando un documento fuente deja de ser accesible',
        nk_security3: 'Autenticación con Clerk y control de acceso basado en roles (super admin, manager, employee)',
        nk_security4: 'Registro de auditoría de acciones sensibles, incluidas las rechazadas, con exportación a CSV y Excel',
        nk_security5: 'Validación de archivos subidos y análisis de malware con ClamAV',
        nk_quality_label: 'Calidad de ingeniería',
        nk_quality1: 'Más de 700 tests automatizados de backend (pytest)',
        nk_quality2: 'Tests de chunking, búsqueda híbrida, ranking, historial de conversación y validación de citas',
        nk_quality3: 'Arquitectura de puertos y adaptadores, con los proveedores de LLM y embeddings detrás de interfaces',
        nk_quality4: 'Decisiones de diseño documentadas como Architecture Decision Records',

        // Project 1: Warehouse Inventory
        proj1_title: 'Sistema de Gestión de Inventario de Bodega',
        proj1_context: 'Inservio Home · Sídney, Australia',
        proj1_problem: 'Reemplazar el seguimiento manual de inventario en Excel en una bodega farmacéutica con cadena de frío, con un software que permite monitoreo de stock en tiempo real, seguimiento de pedidos y alertas de bajo stock.',
        proj1_approach: 'Aplicación full-stack en TypeScript: frontend en React, API REST con Express, SQLite con Drizzle ORM y autenticación por sesión con permisos basados en roles.',
        proj1_result1: 'Seguimiento en tiempo real',
        proj1_result2: 'Reportes semanales',
        proj1_result3: 'Administración basada en roles',

        // Project 2: Soil Fertility
        proj2_title: 'Predicción de Fertilidad del Suelo',
        proj2_problem: 'Predecir fertilidad del suelo desde propiedades químicas.',
        proj2_approach: 'Random Forest con GridSearchCV y validación cruzada.',
        proj2_result1: '~91% precisión',
        proj2_result2: 'Estable entre folds',
        proj2_result3: 'Clave: N, P, pH, Cu',

        // Project 3: Time Series
        proj3_title: 'Pronóstico de Series Temporales',
        proj3_problem: 'Predecir valores futuros de series temporales.',
        proj3_approach: 'Pronóstico Ingenuo y Media Móvil Simple con evaluación MAE.',
        proj3_result1: 'Múltiples métodos comparados',
        proj3_result2: 'Evaluación MAE',
        proj3_result3: 'Análisis visual de tendencias',

        // Skills
        skills_title: 'Mis Habilidades',
        skills_subtitle: 'Tecnologías y prácticas utilizadas en mis proyectos',
        skills_languages: 'Lenguajes de Programación',
        skills_backend: 'Ingeniería Backend',
        skills_ai: 'Ingeniería de IA',
        skills_databases: 'Bases de Datos',
        skills_frontend: 'Ingeniería Frontend',
        skills_tools: 'Infraestructura y Herramientas',
        skills_se: 'Ingeniería de Software',
        skills_data: 'Datos y Machine Learning',
        skill_rag: 'Generación Aumentada por Recuperación (RAG)',
        skill_llm: 'Integración de LLM',
        skill_semantic: 'Búsqueda Semántica y Vectorial',
        skill_hybrid: 'Búsqueda Híbrida',
        skill_prompt: 'Prompt Engineering',
        skill_docproc: 'Procesamiento de Documentos',
        skill_api: 'Diseño de APIs',
        skill_arch: 'Arquitectura de Puertos y Adaptadores',
        skill_auth: 'Autenticación y Autorización',
        skill_testing: 'Testing Automatizado (pytest)',
        skill_secure: 'Desarrollo Seguro de Aplicaciones',

        // Contact
        contact_title: 'Contacto',
        contact_subtitle: 'Trabajemos juntos',
        contact_text: 'Estoy abierto a oportunidades en Ingeniería de Software, Ingeniería de IA e Ingeniería Backend en Australia, Chile, Europa o en modalidad remota. ¡No dudes en contactarme!',
        contact_cv_link: 'Ver CV',

        // Image descriptions
        alt_nk1: 'Copiloto de NexaKnow respondiendo una pregunta sobre un procedimiento, con una cita numerada que enlaza a la página 4 del documento fuente',
        alt_nk2: 'Panel de NexaKnow con documentos accesibles, estado de aprobación y archivos recientes',
        alt_nk3: 'Base de conocimiento de NexaKnow con documentos aprobados por departamento, disponibles para el Copiloto',
        alt_nk4: 'Formulario de carga de documentos de NexaKnow con aviso de análisis de malware y reglas de acceso denegadas por defecto',
        alt_nk5: 'Registro de auditoría de NexaKnow con filtros por resultado, acción, período, persona y departamento',
        alt_wims1: 'Panel del sistema de inventario',
        alt_wims2: 'Lista de inventario con niveles de stock',
        alt_wims3: 'Pantalla de seguimiento de pedidos',
        alt_wims4: 'Pantalla de reportes operacionales',
        alt_wims5: 'Formulario para agregar un ítem al inventario',
        alt_soil: 'Gráfico de importancia de variables del modelo de fertilidad del suelo',
        alt_ts: 'Pronóstico ingenuo comparado con los valores reales de la serie temporal',

        // Accessibility labels
        aria_prev: 'Captura anterior',
        aria_next: 'Captura siguiente',
        aria_slide: 'Mostrar captura',
        aria_expand: 'Ver captura en tamaño completo',

        // Footer
        footer_text: '© 2026 mmerinodev. Todos los derechos reservados.'
    }
};

let currentLang = 'en';

/* ==========================================
   Language Toggle System
   ========================================== */
function initLanguageToggle() {
    const langBtns = document.querySelectorAll('.lang-btn');
    const savedLang = localStorage.getItem('language') || 'en';

    // Apply saved language
    setLanguage(savedLang);

    // Add click handlers
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            setLanguage(lang);
            localStorage.setItem('language', lang);
        });
    });
}

function setLanguage(lang) {
    const t = translations[lang];
    if (!t) return;
    currentLang = lang;

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            // Handle elements with SVG children (like category titles and buttons with icons)
            const svg = el.querySelector('svg');
            if (svg) {
                el.innerHTML = '';
                el.appendChild(svg);
                el.appendChild(document.createTextNode(' ' + t[key]));
            } else {
                el.textContent = t[key];
            }
        }
    });

    // Image descriptions
    document.querySelectorAll('[data-i18n-alt]').forEach(img => {
        const key = img.getAttribute('data-i18n-alt');
        if (t[key]) img.alt = t[key];
    });

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        const active = btn.dataset.lang === lang;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
    });

    // Update html lang attribute
    document.documentElement.lang = lang;

    updateAriaLabels();

    // Update language-specific CV link
    updateCvLink(lang);
}

// labels for controls created or labelled in JS (carousel, lightbox trigger)
function updateAriaLabels() {
    const t = translations[currentLang];
    document.querySelectorAll('.carousel-prev').forEach(b => b.setAttribute('aria-label', t.aria_prev));
    document.querySelectorAll('.carousel-next').forEach(b => b.setAttribute('aria-label', t.aria_next));
    document.querySelectorAll('.carousel-dot').forEach(dot => {
        dot.setAttribute('aria-label', `${t.aria_slide} ${Number(dot.dataset.index) + 1}`);
    });
    document.querySelectorAll('.expand-icon').forEach(b => b.setAttribute('aria-label', t.aria_expand));
}

function updateCvLink(lang) {
    const cvLinks = document.querySelectorAll('[data-cv-link]');
    if (cvLinks.length === 0) return;

    const cvByLanguage = {
        en: 'assets/CV/Martin_Merino_CV_EN_2026-12.pdf',
        es: 'assets/CV/Martin_Merino_CV_ES_2026-12.pdf'
    };

    const targetUrl = cvByLanguage[lang] || cvByLanguage.en;
    cvLinks.forEach(link => {
        link.href = targetUrl;
    });
}

/* ==========================================
   Mobile Menu Toggle
   ========================================== */
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!navToggle || !navMenu) return;

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/* ==========================================
   Smooth Scrolling
   ========================================== */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });
}

/* ==========================================
   Scroll Reveal Animation
   ========================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.expertise-card, .project-card, .about-content, .contact-content'
    );

    // Add reveal class to elements
    revealElements.forEach(el => {
        el.classList.add('reveal');
    });

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;

            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    // Initial check
    revealOnScroll();

    // Check on scroll
    window.addEventListener('scroll', revealOnScroll, { passive: true });
}

/* ==========================================
   Navbar Background on Scroll
   ========================================== */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 11, 0.95)';
        } else {
            navbar.style.background = 'rgba(10, 10, 11, 0.8)';
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
}

/* ==========================================
   Active Navigation Link
   ========================================== */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const handleScroll = () => {
        const scrollY = window.scrollY;
        const navHeight = document.querySelector('.navbar').offsetHeight;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionBottom) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
}

/* ==========================================
   Image Carousel
   ========================================== */
function initCarousels() {
    const carousels = document.querySelectorAll('[data-carousel]');
    
    carousels.forEach(carousel => {
        const slides = carousel.querySelectorAll('.carousel-slide');
        const prevBtn = carousel.querySelector('.carousel-prev');
        const nextBtn = carousel.querySelector('.carousel-next');
        const dotsContainer = carousel.querySelector('.carousel-dots');
        
        if (slides.length === 0) return;
        
        let currentIndex = 0;
        
        // Create dots
        slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.classList.add('carousel-dot');
            dot.dataset.index = index;
            dot.setAttribute('aria-label', `Show screenshot ${index + 1}`);
            if (index === 0) {
                dot.classList.add('active');
                dot.setAttribute('aria-current', 'true');
            }
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
        
        const dots = dotsContainer.querySelectorAll('.carousel-dot');
        
        function goToSlide(index) {
            slides[currentIndex].classList.remove('active');
            dots[currentIndex].classList.remove('active');
            dots[currentIndex].removeAttribute('aria-current');
            
            currentIndex = index;
            if (currentIndex >= slides.length) currentIndex = 0;
            if (currentIndex < 0) currentIndex = slides.length - 1;
            
            slides[currentIndex].classList.add('active');
            dots[currentIndex].classList.add('active');
            dots[currentIndex].setAttribute('aria-current', 'true');
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                goToSlide(currentIndex - 1);
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                goToSlide(currentIndex + 1);
            });
        }
    });
}

/* ==========================================
   Image Lightbox with Navigation
   ========================================== */
let currentLightboxImages = [];
let currentLightboxIndex = 0;

function openLightbox(imageSrc, allImages = [], startIndex = 0) {
    // Store images for navigation
    currentLightboxImages = allImages.length > 0 ? allImages : [imageSrc];
    currentLightboxIndex = startIndex;
    
    // Create lightbox if it doesn't exist
    let lightbox = document.querySelector('.lightbox');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', 'Screenshot viewer');
        lightbox.innerHTML = `
            <button class="lightbox-close" aria-label="Close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <button class="lightbox-nav lightbox-nav-desktop lightbox-prev" aria-label="Previous image">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
            </button>
            <div class="lightbox-content">
                <img class="lightbox-image" src="" alt="Full size image">
                <div class="lightbox-arrows-mobile">
                    <button class="lightbox-nav lightbox-prev-mobile" aria-label="Previous image">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="15 18 9 12 15 6"></polyline>
                        </svg>
                    </button>
                    <button class="lightbox-nav lightbox-next-mobile" aria-label="Next image">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </button>
                </div>
            </div>
            <button class="lightbox-nav lightbox-nav-desktop lightbox-next" aria-label="Next image">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            </button>
        `;
        document.body.appendChild(lightbox);
        
        // Close on button click
        lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
        
        // Navigation buttons (desktop)
        lightbox.querySelector('.lightbox-prev').addEventListener('click', (e) => {
            e.stopPropagation();
            navigateLightbox(-1);
        });
        
        lightbox.querySelector('.lightbox-next').addEventListener('click', (e) => {
            e.stopPropagation();
            navigateLightbox(1);
        });
        
        // Navigation buttons (mobile)
        lightbox.querySelector('.lightbox-prev-mobile').addEventListener('click', (e) => {
            e.stopPropagation();
            navigateLightbox(-1);
        });
        
        lightbox.querySelector('.lightbox-next-mobile').addEventListener('click', (e) => {
            e.stopPropagation();
            navigateLightbox(1);
        });
        
        // Close on background click
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        });
    }
    
    // Update navigation buttons visibility
    updateLightboxNav();
    
    // Set image and show
    lightbox.querySelector('.lightbox-image').src = currentLightboxImages[currentLightboxIndex];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox-close').focus();
}

function navigateLightbox(direction) {
    currentLightboxIndex += direction;
    if (currentLightboxIndex < 0) currentLightboxIndex = currentLightboxImages.length - 1;
    if (currentLightboxIndex >= currentLightboxImages.length) currentLightboxIndex = 0;
    
    const lightbox = document.querySelector('.lightbox');
    if (lightbox) {
        lightbox.querySelector('.lightbox-image').src = currentLightboxImages[currentLightboxIndex];
    }
}

function updateLightboxNav() {
    const lightbox = document.querySelector('.lightbox');
    if (!lightbox) return;
    
    // Show/hide navigation based on number of images
    const showNav = currentLightboxImages.length > 1;
    
    // Desktop arrows
    const prevBtn = lightbox.querySelector('.lightbox-nav-desktop.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-nav-desktop.lightbox-next');
    if (prevBtn) prevBtn.style.display = showNav ? 'flex' : 'none';
    if (nextBtn) nextBtn.style.display = showNav ? 'flex' : 'none';
    
    // Mobile arrows container
    const mobileArrows = lightbox.querySelector('.lightbox-arrows-mobile');
    if (mobileArrows) {
        mobileArrows.style.display = showNav ? 'flex' : 'none';
    }
}

function closeLightbox() {
    const lightbox = document.querySelector('.lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/* ==========================================
   Init Lightbox for Static Images
   ========================================== */
function initImageLightbox() {
    // Add expand hotspot and icon to all project images
    document.querySelectorAll('.project-image').forEach(container => {
        // Add hotspot if not already present
        if (!container.querySelector('.expand-hotspot')) {
            const hotspot = document.createElement('div');
            hotspot.className = 'expand-hotspot';
            container.appendChild(hotspot);
        }
        
        // Add expand icon if not already present
        if (!container.querySelector('.expand-icon')) {
            // a real button, so the full-size view is reachable by keyboard
            const icon = document.createElement('button');
            icon.type = 'button';
            icon.className = 'expand-icon';
            icon.setAttribute('aria-label', 'View screenshot full size');
            icon.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <polyline points="9 21 3 21 3 15"></polyline>
                    <line x1="21" y1="3" x2="14" y2="10"></line>
                    <line x1="3" y1="21" x2="10" y2="14"></line>
                </svg>
            `;
            container.appendChild(icon);
        }
        
        // Get the clickable elements
        const hotspot = container.querySelector('.expand-hotspot');
        const icon = container.querySelector('.expand-icon');
        
        // Function to get all images and current index
        const getImagesInfo = () => {
            const slides = container.querySelectorAll('.carousel-slide');
            if (slides.length > 0) {
                // For carousels, get all images and find the active one
                const allImages = Array.from(slides).map(slide => slide.src);
                const activeSlide = container.querySelector('.carousel-slide.active');
                const currentIndex = activeSlide ? Array.from(slides).indexOf(activeSlide) : 0;
                return { images: allImages, index: currentIndex };
            }
            // For static images
            const img = container.querySelector('img');
            return img ? { images: [img.src], index: 0 } : { images: [], index: 0 };
        };
        
        // Add click handlers to hotspot and icon
        [hotspot, icon].forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const { images, index } = getImagesInfo();
                if (images.length > 0) {
                    openLightbox(images[index], images, index);
                }
            });
        });
    });
}
