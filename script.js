// Filter learning modules on modules.html
function filterModules(category, btn) {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const items = document.querySelectorAll('.module-item');
  items.forEach(item => {
    if (category === 'all' || item.dataset.category === category) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });
}

// Open and close tutorial description modal on modules.html
function openLesson(title, description) {
  const modal = document.getElementById('lessonModal');
  if (!modal) return;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalDesc').textContent = description;
  modal.style.display = 'flex';
}

function closeLesson() {
  const modal = document.getElementById('lessonModal');
  if (modal) modal.style.display = 'none';
}

// Redirect to contact page with selected instructor on instructors.html
function bookInstructor(instructorName) {
  localStorage.setItem('selectedInstructor', instructorName);
  window.location.href = 'contact.html';
}

// Handle Contact Form submission & pre-fill instructor inquiry on contact.html
document.addEventListener('DOMContentLoaded', () => {
  const savedInstructor = localStorage.getItem('selectedInstructor');
  const messageBox = document.getElementById('message');

  if (savedInstructor && messageBox) {
    messageBox.value = `Hi, I would like to book a class with ${savedInstructor}.`;
    localStorage.removeItem('selectedInstructor');
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fullName').value.trim();
      const style = document.getElementById('styleSelect').value;
      const feedback = document.getElementById('formFeedback');

      feedback.textContent = `Thank you, ${name}! Your inquiry for ${style} classes has been received.`;
      contactForm.reset();
    });
  }
});