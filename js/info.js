// =====================================================
// FeastExpress - About Us, Contact Us and FAQs
// (Member 3: Alyaan Udin)
// =====================================================

// ---------- CONTACT FORM VALIDATION ----------
function showFieldError(id, message) {
  const field = document.getElementById(id);
  document.getElementById("err-" + id).textContent = message;
  field.classList.toggle("invalid", message !== "");
  return message === "";
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();

    const f = form.elements;
    const name = f["name"].value.trim();
    const email = f["email"].value.trim();
    const subject = f["subject"].value;
    const message = f["message"].value.trim();

    let valid = true;
    valid = showFieldError("name", name.length < 3 ? "Please enter your name (at least 3 characters)." : "") && valid;
    valid = showFieldError("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Please enter a valid email address.") && valid;
    valid = showFieldError("subject", subject ? "" : "Please choose a subject.") && valid;
    valid = showFieldError("message", message.length < 15 ? "Your message should be at least 15 characters." : "") && valid;

    const result = document.getElementById("contact-result");
    if (!valid) {
      result.className = "form-msg error";
      result.textContent = "Please fix the highlighted fields.";
      return;
    }

    // Save the message in Local Storage (no real server in this project)
    const messages = readStorage("fe_messages", []);
    messages.push({ name, email, subject, message, date: new Date().toISOString() });
    writeStorage("fe_messages", messages);

    result.className = "form-msg success";
    result.textContent = "Thanks " + name.split(" ")[0] + "! Your message has been sent. We'll reply within 24 hours.";
    form.reset();
  });

  // Live character counter for the message box
  const messageBox = form.elements["message"];
  const counter = document.getElementById("char-count");
  const updateCounter = () => (counter.textContent = messageBox.value.length + " / 500");
  messageBox.addEventListener("input", updateCounter);
  form.addEventListener("reset", () => setTimeout(updateCounter, 0));
}

// ---------- FAQ ACCORDION ----------
function setupFAQ() {
  const questions = document.querySelectorAll(".faq-question");
  if (questions.length === 0) return;

  questions.forEach(button => {
    button.addEventListener("click", () => {
      const item = button.parentElement;
      const isOpen = item.classList.contains("open");

      // Close all, then open the clicked one (unless it was already open)
      document.querySelectorAll(".faq-item").forEach(i => {
        i.classList.remove("open");
        i.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  // FAQ search
  const search = document.getElementById("faq-search");
  const noResults = document.getElementById("faq-none");
  search.addEventListener("input", () => {
    const text = search.value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll(".faq-item").forEach(item => {
      const match = item.textContent.toLowerCase().includes(text);
      item.classList.toggle("hidden", !match);
      if (match) shown++;
    });
    noResults.classList.toggle("hidden", shown > 0);
  });
}

// ---------- Run ----------
document.addEventListener("DOMContentLoaded", () => {
  setupContactForm();
  setupFAQ();
});
