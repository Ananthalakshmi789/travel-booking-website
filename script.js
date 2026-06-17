function searchTickets(event){
event.preventDefault();

let from = document.getElementById("from").value;
let to = document.getElementById("to").value;
let type = document.getElementById("type").value;

document.getElementById("result").innerHTML = `
<h3>Available ${type} Tickets</h3>

<p><b>${from} ➜ ${to}</b></p>
<p>Bus Available: 08:00 AM to 12:00 PM</p>
<p>Price: ₹500</p>
<button onclick="bookTicket()">Book Ticket</button>

<br><br>

<p><b>${from} ➜ ${to}</b></p>
<p>Bus Available: 01:00 PM to 05:00 PM</p>
<p>Price: ₹700</p>
<button onclick="bookTicket()">Book Ticket</button>

<br><br>

<p><b>${from} ➜ ${to}</b></p>
<p>Bus Available: 06:00 PM to 10:00 PM</p>
<p>Price: ₹900</p>
<button onclick="bookTicket()">Book Ticket</button>
`;
}

function bookTicket(){
alert("Ticket Booked Successfully!");
}