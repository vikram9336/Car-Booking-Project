/* ==========
   UTILITY: Toast Notifications
========== */
function showToast(message, type = "success") {
  // Create toast element
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerText = message;
  
  // Style directly for simplicity
  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.right = "20px";
  toast.style.background = type === "success" ? "#16a34a" : "#dc2626";
  toast.style.color = "#fff";
  toast.style.padding = "12px 18px";
  toast.style.borderRadius = "8px";
  toast.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
  toast.style.fontWeight = "500";
  toast.style.opacity = "0";
  toast.style.transform = "translateY(20px)";
  toast.style.transition = "all 0.3s ease";
  toast.style.zIndex = "1000";

  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  });

  // Remove after 3s
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ==========
   Bookings Logic with Animations
========== */
function loadBookings() {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  const list = document.getElementById("upcomingList");
  list.innerHTML = "";

  bookings.forEach((booking, index) => {
    const card = document.createElement("div");
    card.classList.add("booking-card");
    card.style.opacity = "0";
    card.style.transform = "translateY(15px)";
    card.innerHTML = `
      <p><strong>Guest:</strong> ${booking.guestName}</p>
      <p><strong>Trip:</strong> ${booking.tripType} - ${booking.tripDateTime}</p>
      <p><strong>Status:</strong> Upcoming</p>
      <button onclick="cancelBooking(${index})" class="cancel-btn">Cancel</button>
    `;
    list.appendChild(card);

    // Animate card
    setTimeout(() => {
      card.style.transition = "all 0.4s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 100);
  });
}

function cancelBooking(index) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.splice(index, 1);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  loadBookings();
  showToast("Booking cancelled", "error");
}

// Booking Form Submission
document.getElementById("bookingForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const booking = {};
  formData.forEach((value, key) => booking[key] = value);

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  
  e.target.reset();
  loadBookings();
  showToast("Booking submitted successfully!");
});

/* ==========
   Reviews Logic
========== */
function loadReviews() {
  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  const reviewsContainer = document.getElementById('submittedReviews');
  reviewsContainer.innerHTML = "";
  
  reviews.forEach((r, i) => {
    let reviewHTML = `
      <div class="review-card" style="opacity:0; transform:scale(0.95); transition:all 0.3s ease;">
        <div class="stars">${'★'.repeat(r.rating)}<span style="color:#ddd;">${'★'.repeat(5-r.rating)}</span></div>
        <strong>${r.name}</strong>
        <div>${r.text}</div>
      </div>
    `;
    reviewsContainer.innerHTML += reviewHTML;
  });

  // Animate cards in
  document.querySelectorAll('#submittedReviews .review-card').forEach((card, i) => {
    setTimeout(() => {
      card.style.opacity = "1";
      card.style.transform = "scale(1)";
    }, i * 100);
  });
}

document.getElementById('starReviewForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  let rating = document.querySelector('input[name="rating"]:checked');
  let reviewText = this.review.value.trim();
  let reviewerName = this.name.value.trim();
  
  if (!rating) {
    showToast('Please select a star rating!', 'error');
    return;
  }

  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  reviews.unshift({
    name: reviewerName,
    rating: +rating.value,
    text: reviewText
  });
  localStorage.setItem("reviews", JSON.stringify(reviews));
  
  loadReviews();
  this.reset();
  showToast("Review submitted. Thank you!");
});

/* ==========
   Help Centre Accordion Animation
========== */
document.querySelectorAll(".help-centre details").forEach(detail => {
  detail.addEventListener("toggle", () => {
    if (detail.open) {
      detail.style.animation = "fadeIn 0.3s ease";
    }
  });
});

/* ==========
   Sidebar Navigation Highlight & Smooth Scroll
========== */
document.querySelectorAll(".sidebar ul li").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".sidebar ul li").forEach(li => li.style.background = "");
    item.style.background = "#2563eb";

    // Smooth scroll to matching section if ID exists
    const targetText = item.textContent.trim().toLowerCase();
    const section = [...document.querySelectorAll("section")]
      .find(sec => sec.querySelector("h2")?.textContent.trim().toLowerCase().includes(targetText));
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ==========
   Initial Load
========== */
window.addEventListener("DOMContentLoaded", () => {
  loadBookings();
  loadReviews();
});
.main-content {
  position: relative;
  z-index: 1;
  /* existing styles... */
}

/* Overlay car image as a faint background, stops at form/screenshot height */
function loadReviews() {
  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  const container = document.getElementById("submittedReviews");
  container.innerHTML = "";

  reviews.forEach(r => {
    let reviewHTML = `
      <div class="review-card">
        <div class="stars">${'★'.repeat(r.rating)}<span style="color:#ccc;">${'★'.repeat(5 - r.rating)}</span></div>
        <strong>${r.name}</strong>
        <div>${r.text}</div>
      </div>
    `;
    container.innerHTML += reviewHTML;
  });
}

document.getElementById("starReviewForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const form = e.target;
  let ratingInput = form.querySelector('input[name="rating"]:checked');
  if (!ratingInput) {
    alert("Please select a star rating.");
    return;
  }

  const reviewText = form.review.value.trim();
  const reviewerName = form.name.value.trim();

  if (!reviewText || !reviewerName) {
    alert("Please fill in all fields.");
    return;
  }

  const newReview = {
    name: reviewerName,
    rating: parseInt(ratingInput.value),
    text: reviewText
  };

  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  reviews.unshift(newReview); // Add to the front (newest first)
  localStorage.setItem("reviews", JSON.stringify(reviews));

  form.reset();
  loadReviews();
  alert("Thank you for your review!");
});

// Load existing reviews on page load
window.addEventListener("DOMContentLoaded", loadReviews);