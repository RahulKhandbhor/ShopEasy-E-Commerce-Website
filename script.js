document.addEventListener("DOMContentLoaded", () => {
  // Add to Cart Interactive Trigger
  const cartButtons = document.querySelectorAll(".add-cart-btn");
  cartButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const productName = e.target.getAttribute("data-product");
      alert(`Success! "${productName}" has been added to your cart.`);
    });
  });

  // Contact Form Submission
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      alert(`Thank you, ${name}! Your inquiry was submitted. Our team will get back to you shortly.`);
      contactForm.reset();
    });
  }
});