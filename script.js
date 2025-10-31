// Only run on routes.html
if (document.getElementById("routes-list")) {
  const routes = [
    { name: "Visakhapatnam → Hyderabad", from: "Visakhapatnam", to: "Hyderabad", time: "08:00 AM", price: 750 },
    { name: "Hyderabad → Visakhapatnam", from: "Hyderabad", to: "Visakhapatnam", time: "10:30 AM", price: 750 },
    { name: "Chennai → Bengaluru", from: "Chennai", to: "Bengaluru", time: "07:00 AM", price: 600 },
    { name: "Bengaluru → Chennai", from: "Bengaluru", to: "Chennai", time: "01:00 PM", price: 600 },
    { name: "Hyderabad → Pune", from: "Hyderabad", to: "Pune", time: "09:00 PM", price: 900 },
    { name: "Pune → Hyderabad", from: "Pune", to: "Hyderabad", time: "06:00 AM", price: 900 }
  ];

  const container = document.getElementById("routes-list");

  // Display clickable route cards
  routes.forEach(route => {
    const card = document.createElement("div");
    card.classList.add("route-card");
    card.innerHTML = `
      <h3>${route.name}</h3>
      <p><b>Departure:</b> ${route.time}</p>
      <p><b>Fare:</b> ₹${route.price}</p>
      <button>Book Now</button>
    `;
    card.querySelector("button").onclick = () => selectRoute(route);
    container.appendChild(card);
  });

  // Store selected route for payment page
  function selectRoute(route) {
    localStorage.setItem("selectedRoute", JSON.stringify(route));
    window.location.href = "payment.html";
  }
}
