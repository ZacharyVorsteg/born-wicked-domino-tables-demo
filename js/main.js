(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  if (nav) {
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
  var dots = Array.prototype.slice.call(document.querySelectorAll(".hero-controls button"));
  var index = 0;
  var timer;

  function show(i) {
    if (!slides.length) return;
    index = (i + slides.length) % slides.length;
    slides.forEach(function (slide, n) {
      slide.classList.toggle("is-active", n === index);
    });
    dots.forEach(function (dot, n) {
      if (n === index) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }

  function start() {
    stop();
    timer = window.setInterval(function () { show(index + 1); }, 6500);
  }
  function stop() {
    if (timer) window.clearInterval(timer);
  }

  dots.forEach(function (dot, n) {
    dot.addEventListener("click", function () {
      show(n);
      start();
    });
  });
  var hero = document.querySelector(".hero");
  if (hero) {
    hero.addEventListener("mouseenter", stop);
    hero.addEventListener("mouseleave", start);
    start();
  }

  var box = document.getElementById("lightbox");
  var closer = document.getElementById("lightbox-close");
  if (box && closer) {
    document.querySelectorAll("[data-full]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        var img = link.querySelector("img");
        box.querySelector("img").src = link.getAttribute("href");
        box.querySelector("img").alt = img ? img.alt : "";
        box.showModal();
      });
    });
    closer.addEventListener("click", function () { box.close(); });
    box.addEventListener("click", function (event) {
      if (event.target === box) box.close();
    });
  }

  document.querySelectorAll("form[data-mail]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var note = form.querySelector(".form-note");
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var subject = form.subject.value.trim() || "Custom Domino Table Inquiry";
      var message = form.message.value.trim();
      if (!name || !email || !message) {
        if (note) note.textContent = "Your Name, Your Email, and Your Message are required.";
        return;
      }
      var body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
      window.location.href = "mailto:Bornwicked2@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      if (note) note.textContent = "This opens your email app, addressed to Bornwicked2@gmail.com. You can also call (561) 596-1565.";
    });
  });
})();
