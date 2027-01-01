const projectDetails = {
      bloodconnect: {
        meta: "01 | Web & PM | Tugas Akhir Semester",
        title: "BloodConnect",
        summary: "Sistem manajemen rantai pasok bank darah dan pendonor berbasis web menggunakan PHP/Laravel dengan metodologi Scrum.",
        points: [
          "Peran: Project Manager memimpin tim beranggotakan 6 orang.",
          "Pengelolaan backlog, sprint, dan kolaborasi kode menggunakan Jira dan Git/GitHub.",
          "Mendukung alur manajemen pendonor, stok kantong darah, dan permintaan rumah sakit."
        ]
      },
      glucose: {
        meta: "02 | Data & BI | Tugas Akhir Semester",
        title: "Dashboard Machine Learning Prediksi Glukosa",
        summary: "Aplikasi web interaktif berbasis Streamlit (app.py) yang mengintegrasikan model regresi dan klasifikasi.",
        points: [
          "Menggunakan Linear Regression untuk memprediksi nilai glukosa.",
          "Menggunakan SMOTE-balanced Naive Bayes untuk klasifikasi hasil yang lebih seimbang.",
          "Dijalankan menggunakan Python, Pandas, Scikit-Learn, dan Streamlit."
        ]
      },
      spotify: {
        meta: "03 | Data & BI | Tugas Akhir Semester",
        title: "Popularitas Lagu Spotify",
        summary: "Analisis machine learning terhadap data lagu Spotify untuk memahami pola popularitas menggunakan tiga pendekatan berbeda.",
        points: [
          "Mencakup regresi, klasifikasi, dan klastering K-Means.",
          "Antarmuka interaktif dibangun dan dijalankan melalui Streamlit."
        ]
      },
      dwbi: {
        meta: "04 | Data & BI | Tugas Akhir Semester",
        title: "Data Warehouse KPI Keuangan E-Commerce",
        summary: "Tugas besar mata kuliah Data Warehouse and Business Intelligence (DWBI) yang dikerjakan secara berkelompok.",
        points: [
          "Perancangan skema bintang (star schema) untuk kebutuhan analitik.",
          "Implementasi alur ETL dan penyajian enam KPI keuangan e-commerce."
        ]
      },
      "ea-mde": {
        meta: "05 | System Analysis | Tugas Akhir Semester",
        title: "Enterprise Architecture & Model-Driven Engineering",
        summary: "Dokumentasi dan pemodelan arsitektur perusahaan (K01_MDE_Laporan) yang mengintegrasikan aspek bisnis, aplikasi, dan teknologi.",
        points: [
          "Menggunakan kerangka kerja TOGAF ADM.",
          "Pemodelan lapisan arsitektur menggunakan ArchiMate dan alur proses dengan BPMN."
        ]
      }
    };

    // Theme toggle
    const htmlEl = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");
    themeToggle.addEventListener("click", () => {
      const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      htmlEl.setAttribute("data-theme", next);
      themeToggle.textContent = next === "dark" ? "Mode Terang" : "Mode Gelap";
      themeToggle.setAttribute("aria-label", next === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap");
    });

    // Mobile menu toggle
    const menuToggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "Tutup" : "Menu";
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "Menu";
      });
    });

    // Ticker pause/play
    const tickerTrack = document.getElementById("tickerTrack");
    const tickerToggle = document.getElementById("tickerToggle");
    tickerToggle.addEventListener("click", () => {
      const paused = tickerTrack.classList.toggle("paused");
      tickerToggle.setAttribute("aria-pressed", String(paused));
      tickerToggle.textContent = paused ? "Putar" : "Jeda";
    });

    // Project filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    const emptyState = document.getElementById("emptyState");

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

        let visibleCount = 0;
        projectCards.forEach((card) => {
          const match = filter === "all" || card.getAttribute("data-category") === filter;
          card.hidden = !match;
          if (match) visibleCount += 1;
        });

        emptyState.hidden = visibleCount > 0;
      });
    });

    // Modal handling
    const modal = document.getElementById("projectModal");
    const modalMeta = document.getElementById("modalMeta");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");
    const modalClose = document.getElementById("modalClose");
    let lastFocused = null;

    function openModal(id) {
      const data = projectDetails[id];
      if (!data) return;
      lastFocused = document.activeElement;
      modalMeta.textContent = data.meta;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = `
        <p>${data.summary}</p>
        <h4>Cakupan Utama</h4>
        <ul>${data.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
      `;
      modal.hidden = false;
      modal.classList.add("open");
      modalClose.focus();
    }

    function closeModal() {
      modal.classList.remove("open");
      modal.hidden = true;
      if (lastFocused) lastFocused.focus();
    }

    document.querySelectorAll(".open-modal-btn").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.getAttribute("data-project")));
    });

    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });
