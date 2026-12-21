const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  });
}

/* =========================================
   CALYSTA - MOBILE NAVIGATION AUTO CLOSE
========================================= */

function closeMobileNav() {
  if (!nav || !menuButton) return;

  nav.classList.remove("open");

  // Tutup semua dropdown
  document.querySelectorAll(".main-nav .nav-dropdown").forEach((item) => {
    item.classList.remove("is-open", "is-hovered");

    const toggle = item.querySelector(".nav-dropdown-toggle");

    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Buka menu");
}

// Tutup ketika link di dalam navigasi diklik
if (nav) {
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });
}

// Tutup ketika URL hash berubah
window.addEventListener("hashchange", closeMobileNav);

// Tutup menggunakan tombol Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMobileNav();
  }
});

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const backTop = document.querySelector(".back-top");

if (backTop) {
  window.addEventListener("scroll", () => {
    backTop.classList.toggle("show", window.scrollY > 450);
  });

  backTop.addEventListener("click", (event) => {
    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// =================================
// HEADER HOVER EFFECT
// =================================

const siteHeader = document.querySelector(".site-header");

if (siteHeader) {
  siteHeader.addEventListener("mouseenter", () => {
    siteHeader.classList.add("hover-active");
  });

  siteHeader.addEventListener("mouseleave", () => {
    siteHeader.classList.remove("hover-active");
  });
}

// =================================
// CALYSTA - WHATSAPP CONTACT FORM
// =================================

const contactForm = document.getElementById("whatsappContactForm");
const contactDateInput = document.getElementById("contactDate");

// FORMAT DAN VALIDASI TANGGAL: DD/MM/YYYY
if (contactDateInput) {
  contactDateInput.addEventListener("input", function () {
    const digits = this.value.replace(/\D/g, "").slice(0, 8);

    const day = digits.slice(0, 2);
    const month = digits.slice(2, 4);
    const year = digits.slice(4, 8);

    let formattedDate = day;

    if (digits.length > 2) {
      formattedDate += "/" + month;
    }

    if (digits.length > 4) {
      formattedDate += "/" + year;
    }

    this.value = formattedDate;

    // VALIDASI TANGGAL SETELAH 8 DIGIT LENGKAP
    if (digits.length === 8) {
      const d = Number(day);
      const m = Number(month);
      const y = Number(year);

      const checkedDate = new Date(y, m - 1, d);

      const isCalendarValid =
        checkedDate.getFullYear() === y &&
        checkedDate.getMonth() === m - 1 &&
        checkedDate.getDate() === d;

      // TANGGAL HARI INI
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      // PESAN VALIDASI
      let errorMessage = "";

      if (!isCalendarValid) {
        errorMessage = "Tanggal yang Anda masukkan tidak valid.";
      } else if (checkedDate < today) {
        errorMessage =
          "Tanggal acara tidak boleh menggunakan tanggal yang sudah berlalu.";
      }

      this.setCustomValidity(errorMessage);
    } else {
      this.setCustomValidity("");
    }
  });
}

// KIRIM FORMULIR KE WHATSAPP
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const service = document.getElementById("contactService").value;
    const date = contactDateInput.value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    // VALIDASI TANGGAL
    if (date !== "") {
      const match = date.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

      if (!match) {
        alert("Masukkan tanggal dengan format DD/MM/YYYY. Contoh: 25/05/2027.");
        contactDateInput.focus();
        return;
      }

      const day = Number(match[1]);
      const month = Number(match[2]);
      const year = Number(match[3]);

      const checkedDate = new Date(year, month - 1, day);

      if (
        checkedDate.getFullYear() !== year ||
        checkedDate.getMonth() !== month - 1 ||
        checkedDate.getDate() !== day
      ) {
        alert("Tanggal yang Anda masukkan tidak valid.");
        contactDateInput.focus();
        return;
      }
    }

    // NOMOR WHATSAPP ADMIN
    const whatsappNumber = "62895365520459";

    // SUSUN PESAN
    const whatsappMessage =
      `Halo CALYSTA Floral Studio, saya ingin bertanya mengenai layanan Anda.\n\n` +
      `Nama: ${name}\n` +
      `Layanan: ${service}\n` +
      `Tanggal acara: ${date || "Belum ditentukan"}\n\n` +
      `Detail kebutuhan:\n${message}\n\n` +
      `Terima kasih.`;

    // BUKA WHATSAPP
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    const whatsappWindow = window.open(whatsappURL, "_blank");

    if (!whatsappWindow) {
      alert(
        "WhatsApp tidak dapat dibuka. Izinkan pop-up untuk website ini, lalu coba kembali.",
      );
    } else {
      // KOSONGKAN FORMULIR SETELAH WHATSAPP BERHASIL DIBUKA
      contactForm.reset();
    }
  });
}

/* =========================================
   CALYSTA - DROPDOWN NAVIGATION
========================================= */

const dropdownItems = document.querySelectorAll(".main-nav .nav-dropdown");

/* HOVER DROPDOWN YANG TERKONTROL */

dropdownItems.forEach((dropdown) => {
  dropdown.addEventListener("pointerenter", () => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    dropdownItems.forEach((item) => {
      item.classList.remove("is-hovered");

      if (item !== dropdown) {
        item.classList.remove("is-open");

        const button = item.querySelector(".nav-dropdown-toggle");

        if (button) {
          button.setAttribute("aria-expanded", "false");
        }
      }
    });

    dropdown.classList.add("is-hovered");
  });

  dropdown.addEventListener("pointerleave", () => {
    dropdown.classList.remove("is-hovered");
  });
});

dropdownItems.forEach((dropdown) => {
  const toggle = dropdown.querySelector(".nav-dropdown-toggle");

  if (!toggle) return;

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();

    const isAlreadyOpen = dropdown.classList.contains("is-open");

    // Tutup dropdown lainnya
    dropdownItems.forEach((item) => {
      item.classList.remove("is-open");

      const button = item.querySelector(".nav-dropdown-toggle");

      if (button) {
        button.setAttribute("aria-expanded", "false");
      }
    });

    // Buka dropdown yang dipilih
    if (!isAlreadyOpen) {
      dropdown.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
    }
  });
});

// Tutup dropdown ketika pengguna klik di luar menu
document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-dropdown")) {
    dropdownItems.forEach((item) => {
      item.classList.remove("is-open");

      const button = item.querySelector(".nav-dropdown-toggle");

      if (button) {
        button.setAttribute("aria-expanded", "false");
      }
    });
  }
});

// Tutup dropdown menggunakan tombol Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    dropdownItems.forEach((item) => {
      item.classList.remove("is-open");

      const button = item.querySelector(".nav-dropdown-toggle");

      if (button) {
        button.setAttribute("aria-expanded", "false");
      }
    });
  }
});

// Tutup dropdown setelah submenu dipilih

document.querySelectorAll(".main-nav .dropdown-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    dropdownItems.forEach((item) => {
      item.classList.remove("is-open");
      item.classList.remove("is-hovered");

      const button = item.querySelector(".nav-dropdown-toggle");

      if (button) {
        button.setAttribute("aria-expanded", "false");
      }
    });
  });
});
