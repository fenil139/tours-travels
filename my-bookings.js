const currentUser = JSON.parse(
    sessionStorage.getItem("currentUser") || "null"
);

const bookings = JSON.parse(
    localStorage.getItem("wanderwiseBookings") || "[]"
);

const bookingsList = document.getElementById("bookingsList");
const emptyMessage = document.getElementById("emptyMessage");

if (!currentUser) {
    alert("Please login first!");
    sessionStorage.setItem(
        "redirectAfterLogin",
        "my-bookings.html"
    );

    window.location.href = "login.html";
} else {
    const userBookings = bookings.filter(
        booking => booking.email === currentUser.email
    );

    if (userBookings.length === 0) {

        emptyMessage.textContent =
            "You have not booked any tours yet.";

    } else {

        emptyMessage.textContent = "";

        userBookings.forEach(booking => {

            const row = document.createElement("tr");

            const values = [
                booking.name,
                booking.email,
                booking.destination,
                booking.date,
                booking.travellers,
                booking.phone
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });
            bookingsList.appendChild(row);
        });
    }
}