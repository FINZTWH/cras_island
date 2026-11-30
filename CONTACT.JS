// Initialize EmailJS with your public key
(function() {
  emailjs.init("zv98iVJiRdHNK8fPm"); // your EmailJS public key
})();

// Wait until the DOM is ready
document.addEventListener("DOMContentLoaded", function() {
  const form = document.querySelector(".booking-form");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    // Optional: show loading popup
    Swal.fire({
      title: "Sending...",
      text: "Please wait while we send your message.",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    // Send the email
    emailjs.sendForm("service_dc3vqn8", "template_m150fvc", form)
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "CRĀS ISLAND",
          text: "✅ Your message has been successfully sent!",
          confirmButtonColor: "#3085d6"
        });
        form.reset();
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "CRĀS ISLAND",
          text: "❌ Something went wrong: " + error.text,
          confirmButtonColor: "#d33"
        });
      });
  });
});
