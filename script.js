const destinations = [
  { id: 1, name: "Goa Beach Escape", place: "Goa, India", category: "Beach", days: "4 Days / 3 Nights", price: 8999, image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80", description: "Relax on sunny beaches and enjoy coastal views." },
  { id: 2, name: "Manali Mountain Trip", place: "Himachal Pradesh, India", category: "Mountain", days: "5 Days / 4 Nights", price: 12999, image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80", description: "Enjoy fresh mountain air and beautiful valleys." },
  { id: 3, name: "Jaipur Heritage Tour", place: "Rajasthan, India", category: "Heritage", days: "3 Days / 2 Nights", price: 7499, image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=80", description: "Explore royal palaces, forts, and colourful markets." },
  { id: 4, name: "Andaman Island Holiday", place: "Andaman, India", category: "Beach", days: "6 Days / 5 Nights", price: 18999, image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=80", description: "Discover clear water, islands, and peaceful beaches." },
  { id: 5, name: "Kashmir Valley Escape", place: "Kashmir, India", category: "Mountain", days: "5 Days / 4 Nights", price: 15999, image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=900&q=80", description: "Experience scenic valleys and unforgettable landscapes." },
  { id: 6, name: "Agra Culture Tour", place: "Uttar Pradesh, India", category: "Heritage", days: "2 Days / 1 Night", price: 5999, image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80", description: "Visit iconic monuments and learn about Indian history." }
];

const grid = document.getElementById("destinationGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const destinationSelect = document.getElementById("destinationSelect");
const bookingForm = document.getElementById("bookingForm");
const bookingList = document.getElementById("bookingList");

function renderDestinations() {
  const search = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const filtered = destinations.filter(item =>
    (item.name.toLowerCase().includes(search) || item.place.toLowerCase().includes(search)) &&
    (category === "all" || item.category === category)
  );

  grid.innerHTML = filtered.length ? filtered.map(item => `
    <article class="destination-card">
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      <div class="card-content">
        <div class="card-top"><span class="tag">${item.category}</span><small>📍 ${item.place}</small></div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="card-bottom">
          <span class="price">₹${item.price.toLocaleString("en-IN")} <small>/ person</small></span>
          <button type="button" data-book="${item.id}">Book now →</button>
        </div>
        <small>${item.days}</small>
      </div>
    </article>`).join("") : '<p class="muted">No destinations found. Try another search.</p>';
}

function fillDestinationOptions() {
  destinationSelect.innerHTML = '<option value="">Select a destination</option>' +
    destinations.map(item => `<option value="${item.name}">${item.name}</option>`).join("");
}

function getBookings() {
  try {
      return JSON.parse(localStorage.getItem("wanderwiseBookings")) || [];
  } catch {
      return [];
  }
}

function saveBookings(bookings) {
  localStorage.setItem("wanderwiseBookings", JSON.stringify(bookings));
}

function renderBookings() {
  const bookings = getBookings();
  if (!bookings.length) {
    bookingList.innerHTML = '<p class="muted">No booking requests yet.</p>';
    return;
  }
  bookingList.innerHTML = bookings.map(item => `
    <div class="booking-item">
      <div><strong>${item.destination}</strong><br><small>${item.name} • ${item.date} • ${item.travellers} traveller(s)</small></div>
      <button class="delete-btn" type="button" data-delete="${item.id}">Delete</button>
    </div>`).join("");
}
renderBookings();

searchInput.addEventListener("input", renderDestinations);
categoryFilter.addEventListener("change", renderDestinations);

grid.addEventListener("click", function(event) {

  const button = event.target.closest("[data-book]");

  if (!button) return;

  let currentUser = JSON.parse(
    sessionStorage.getItem("currentUser") || "null"
);

  if (!currentUser) {

      alert("Please Login to Book a Tour!");

      sessionStorage.setItem("redirectAfterLogin", "index.html#booking");
      window.location.href = "login.html";

      return;
  }

  const selected = destinations.find(
      item => item.id === Number(button.dataset.book)
  );

  destinationSelect.value = selected.name;

  document.getElementById("booking")
      .scrollIntoView({ behavior: "smooth" });

});


bookingForm.addEventListener("submit", function(event) {

  event.preventDefault();

  let currentUser = JSON.parse(
    sessionStorage.getItem("currentUser") || "null"
);

  if (!currentUser) {
      alert("Please Login First to Book a Tour!");
      window.location.href = "login.html";
      return;
  }

  const booking = {
  id: Date.now(),
  name: currentUser.name,
  email: currentUser.email,
  destination: destinationSelect.value,
  date: document.getElementById("travelDate").value,
  travellers: document.getElementById("travellers").value,
  phone: currentUser.phone
};

  let bookings = getBookings();
  bookings.push(booking);
  saveBookings(bookings);
  alert("Tour Booked Successfully!");
  bookingForm.reset();
  renderBookings();
});

bookingList.addEventListener("click", event => {
  const button = event.target.closest("[data-delete]");
  if (!button) return;
  saveBookings(getBookings().filter(item => item.id !== Number(button.dataset.delete)));
  renderBookings();
});

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("open");
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
        });
    });
}
document.querySelectorAll("#navMenu a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("navMenu").classList.remove("open");
}));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("travelDate").min = new Date().toISOString().split("T")[0];

fillDestinationOptions();
renderDestinations();
renderBookings();


const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function(event) {
        event.preventDefault();
        sessionStorage.removeItem("currentUser");
        sessionStorage.removeItem("redirectAfterLogin");
        alert("Logout Successful!");
        window.location.href = "login.html";
    });
}

const myBookingsLink = document.querySelector('a[href="#my-bookings"]');

if (myBookingsLink) {
    myBookingsLink.addEventListener("click", function(event) {
        let currentUser = sessionStorage.getItem("currentUser");
        if (!currentUser) {
            event.preventDefault();
            alert("Please Login First!");
            sessionStorage.setItem(
                "redirectAfterLogin",
                "index.html#my-bookings"
            );
            window.location.href = "login.html";
            return;
        }
        renderBookings();
    });
}