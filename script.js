// Contact Form Validation

const form = document.getElementById('contactForm');

form.addEventListener('submit', function(event) {

  event.preventDefault();

  const name = document.getElementById('name').value.trim();

  const email = document.getElementById('email').value.trim();

  const message = document.getElementById('message').value.trim();

  if (name === "" || email === "" || message === "") {

    alert("Please fill out all fields.");

    return;

  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (!email.match(emailPattern)) {

    alert("Please enter a valid email address.");

    return;

  }

  alert("Thank you, " + name + "! Your message has been sent.");

  form.reset();

});

// Scroll Fade-In Animation

const sections = document.querySelectorAll('.fade-in');

const options = { threshold: 0.1 };

const observer = new IntersectionObserver((entries, observer) => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.classList.add('visible');

      observer.unobserve(entry.target);

    }

  });

}, options);

sections.forEach(section => observer.observe(section));

// Navigation Active Link

const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {

  let current = '';

  sections.forEach(section => {

    const sectionTop = section.offsetTop;

    if(pageYOffset >= sectionTop - 60){

      current = section.getAttribute('id');

    }

  });

  navLinks.forEach(link => {

    link.classList.remove('active');

    if(link.getAttribute('href') === '#' + current){

      link.classList.add('active');

    }

  });

});