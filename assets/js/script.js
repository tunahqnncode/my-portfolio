/* =========================================================
   tbalci.dev — script
   Her özellik, ilgili eleman sayfada varsa çalışır.
   ========================================================= */

/* ---------------------------------------------------------
   PROJELER
   Yeni proje eklemek için bu diziye bir nesne ekle.

   title       : Proje adı
   description : Bir iki cümlelik açıklama
   tags        : Kullanılan teknolojiler
   category    : "javascript" veya "html-css" (Projeler sayfasındaki filtre için)
   github      : GitHub linki
   demo        : Canlı demo linki, yoksa "" bırak
   featured    : true ise Anasayfa'daki "Seçili işler" listesinde de görünür
   --------------------------------------------------------- */
const projects = [
    {
        title: "IP Address Tracker",
        description:
            "Girilen IP adresinin ya da alan adının konum bilgilerini bulup harita üzerinde gösteren uygulama.",
        tags: ["HTML", "CSS", "JavaScript", "API"],
        category: "javascript",
        github: "https://github.com/tunahqnncode/ip-address-tracker",
        demo: "",
        featured: true,
    },
    {
        title: "Product List with Cart",
        description:
            "Ürünleri listeleyen; sepete ekleme, adet güncelleme ve toplam tutarı hesaplama yapabilen sepet arayüzü.",
        tags: ["HTML", "CSS", "JavaScript"],
        category: "javascript",
        github: "https://github.com/tunahqnncode/product-list-with-cart",
        demo: "",
        featured: true,
    },
    {
        title: "Calculator App",
        description: "Temel aritmetik işlemleri yapan, sade ve responsive bir hesap makinesi.",
        tags: ["HTML", "CSS", "JavaScript"],
        category: "javascript",
        github: "https://github.com/tunahqnncode/calculator-app",
        demo: "",
        featured: true,
    },
    {
        title: "Kişisel Portfolyo",
        description:
            "Kendimi, öğrendiğim teknolojileri ve projelerimi tanıtmak için geliştirdiğim kişisel web sitesi.",
        tags: ["HTML", "CSS", "JavaScript"],
        category: "javascript",
        github: "https://github.com/tunahqnncode/my-portfolio",
        demo: "",
        featured: true,
    },
];

const CONTACT_EMAIL = "tunahqncode@gmail.com";

/* ---------------------------------------------------------
   Proje kartları
   --------------------------------------------------------- */
const categoryNames = {
    javascript: "JavaScript",
    "html-css": "HTML & CSS",
};

function projectCard(project, index, full) {
    const number = String(index + 1).padStart(2, "0");
    const tags = project.tags.map((tag) => `<li>${tag}</li>`).join("");
    const demo = project.demo
        ? `<a href="${project.demo}" class="project-link" target="_blank" rel="noopener noreferrer">Canlı demo</a>`
        : "";

    return `
        <article class="project">
            <div class="project-top">
                <span>${number}</span>
                <span>${categoryNames[project.category] || ""}</span>
            </div>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.description}</p>
            <ul class="project-tags">${tags}</ul>
            <div class="project-links">
                <a href="${project.github}" class="project-link" target="_blank" rel="noopener noreferrer">GitHub</a>
                ${full ? demo : ""}
            </div>
        </article>
    `;
}

function renderProjects(grid, items, full) {
    grid.innerHTML = items.length
        ? items.map((p, i) => projectCard(p, i, full)).join("")
        : `<p class="project-empty">Bu kategoride henüz proje yok.</p>`;
}

function initProjects() {
    const grid = document.querySelector("[data-projects]");
    if (!grid) return;

    // Anasayfa: sadece öne çıkanlar
    if (grid.dataset.projects === "featured") {
        renderProjects(grid, projects.filter((p) => p.featured), false);
        return;
    }

    // Projeler sayfası: hepsi + filtre
    renderProjects(grid, projects, true);

    const buttons = document.querySelectorAll(".filter-item");

    buttons.forEach((button) => {
        const filter = button.dataset.filter;
        const count =
            filter === "all" ? projects.length : projects.filter((p) => p.category === filter).length;

        // Hiç projesi olmayan kategorinin butonu gizlenir
        if (count === 0) {
            button.hidden = true;
            return;
        }

        button.insertAdjacentHTML("beforeend", `<span class="filter-count">${count}</span>`);
        if (filter === "all") button.classList.add("is-active");

        button.addEventListener("click", () => {
            buttons.forEach((b) => b.classList.remove("is-active"));
            button.classList.add("is-active");

            renderProjects(
                grid,
                filter === "all" ? projects : projects.filter((p) => p.category === filter),
                true
            );
        });
    });
}

/* ---------------------------------------------------------
   Aydınlık / gece modu
   Seçim tarayıcıda saklanır. Hiç seçim yapılmadıysa
   işletim sisteminin teması kullanılır.
   --------------------------------------------------------- */
function initTheme() {
    const root = document.documentElement;
    const options = document.querySelectorAll(".theme-option");

    const apply = (theme) => {
        root.dataset.theme = theme;
        options.forEach((option) => {
            option.setAttribute("aria-pressed", String(option.dataset.themeValue === theme));
        });
    };

    apply(root.dataset.theme || "light");

    options.forEach((option) => {
        option.addEventListener("click", () => {
            const theme = option.dataset.themeValue;
            apply(theme);
            try {
                localStorage.setItem("theme", theme);
            } catch (e) {
                /* gizli sekmede saklanamayabilir, sorun değil */
            }
        });
    });
}

/* ---------------------------------------------------------
   Mobil menü
   --------------------------------------------------------- */
function initMenu() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("nav");
    if (!toggle || !nav) return;

    const setOpen = (open) => {
        nav.classList.toggle("is-open", open);
        document.body.classList.toggle("menu-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.textContent = open ? "Kapat" : "Menü";
    };

    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    nav.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
    window.addEventListener("resize", () => window.innerWidth > 760 && setOpen(false));
}

/* Bulunulan sayfanın menü linkini işaretler */
function setActiveLink() {
    const clean = (path) => path.replace(/index\.html$/, "");
    const current = clean(window.location.pathname);

    document.querySelectorAll(".nav-link").forEach((link) => {
        if (clean(new URL(link.href).pathname) === current) {
            link.classList.add("is-active");
            link.setAttribute("aria-current", "page");
        }
    });
}

/* ---------------------------------------------------------
   İletişim formu
   Sunucu olmadığı için form, bilgileri doldurulmuş şekilde
   ziyaretçinin e-posta uygulamasını açar.
   --------------------------------------------------------- */
function initContactForm() {
    const form = document.querySelector(".contact-form");
    if (!form) return;

    const fields = form.querySelectorAll(".form-input");
    const status = form.querySelector(".form-status");

    const setError = (field, message) => {
        const group = field.closest(".form-group");
        let error = group.querySelector(".form-error");

        field.classList.toggle("is-invalid", Boolean(message));

        if (!message) {
            error?.remove();
            return;
        }

        if (!error) {
            error = document.createElement("span");
            error.className = "form-error";
            group.appendChild(error);
        }
        error.textContent = message;
    };

    const validate = (field) => {
        const value = field.value.trim();

        if (!value) {
            setError(field, "Bu alan boş bırakılamaz.");
            return false;
        }
        if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            setError(field, "Geçerli bir e-posta adresi girin.");
            return false;
        }

        setError(field, "");
        return true;
    };

    fields.forEach((field) =>
        field.addEventListener("input", () => {
            if (field.classList.contains("is-invalid")) validate(field);
        })
    );

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const valid = [...fields].map(validate).every(Boolean);
        if (!valid) {
            form.querySelector(".is-invalid")?.focus();
            return;
        }

        const data = new FormData(form);
        const body = `Ad: ${data.get("name")}\nE-posta: ${data.get("email")}\n\n${data.get("message")}`;

        window.location.href =
            `mailto:${CONTACT_EMAIL}` +
            `?subject=${encodeURIComponent(data.get("subject"))}` +
            `&body=${encodeURIComponent(body)}`;

        status.hidden = false;
        status.textContent = "E-posta uygulaman açılıyor. Mesajını oradan gönderebilirsin.";
        form.reset();
    });
}

/* ---------------------------------------------------------
   Footer: yıl
   --------------------------------------------------------- */
function initFooter() {
    document.querySelectorAll("[data-year]").forEach((el) => {
        el.textContent = new Date().getFullYear();
    });

    const timeEls = document.querySelectorAll("[data-time]");
    if (!timeEls.length) return;

    const formatter = new Intl.DateTimeFormat("tr-TR", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Europe/Istanbul",
    });

    const tick = () => timeEls.forEach((el) => (el.textContent = formatter.format(new Date())));
    tick();
    setInterval(tick, 30000);
}

/* ---------------------------------------------------------
   Başlat
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMenu();
    setActiveLink();
    initProjects();
    initContactForm();
    initFooter();
});
