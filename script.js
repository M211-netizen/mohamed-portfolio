document.addEventListener("DOMContentLoaded", () => {
  const bigHeader = document.querySelector(".big-header");
  const smallHeader = document.querySelector(".small-header");
  const darkToggle = document.getElementById("darkToggle");
  const whatsappBtn = document.getElementById("whatsappBtn");
  const form = document.getElementById("contactForm");
  const whatsappNumber = "201234567890"; // ضع رقمك هنا

  // ===== Header Scroll =====
  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
      bigHeader.style.display = "none";
      smallHeader.style.display = "flex";
    } else {
      bigHeader.style.display = "flex";
      smallHeader.style.display = "none";
    }
  });

  // ===== Dark Mode =====
  let savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    darkToggle.textContent = "☀️";
  } else {
    document.body.classList.remove("dark");
    darkToggle.textContent = "🌙";
  }

  darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      darkToggle.textContent = "☀️";
    } else {
      localStorage.setItem("theme", "light");
      darkToggle.textContent = "🌙";
    }
  });

  // ===== WhatsApp Auto Message =====
  whatsappBtn.addEventListener("click", () => {
    const name = document.getElementById("name").value || "Someone";
    const message =
      document.getElementById("message").value || "أريد التواصل معك";
    whatsappBtn.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      `مرحبًا، اسمي ${name}. ${message}`
    )}`;
  });

  // ===== Formspree Submission =====
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const response = await fetch(form.action, {
      method: form.method,
      body: formData,
      headers: { Accept: "application/json" },
    });
    if (response.ok) {
      alert("تم إرسال الرسالة بنجاح!");
      form.reset();
    } else {
      alert("حدث خطأ! حاول مرة أخرى.");
    }
  });

  // ===== Scroll Reveal Animations =====
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  reveals.forEach((el) => observer.observe(el));

  // ===== FAQ Toggle =====
  document.querySelectorAll(".faq-item").forEach((item) => {
    item.addEventListener("click", () => {
      item.classList.toggle("active");
    });
  });
});
