const form = document.getElementById("travelForm");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const country = document.getElementById("country").value;
    const departure = document.getElementById("departure").value;
    const returnDate = document.getElementById("return").value;
    const travelType = document.getElementById("travelType").value;

    result.innerHTML = `
        <h2> Trip Planned Successfully!</h2>

        <p><strong> Name:</strong> ${name}</p>
        <p><strong> Email:</strong> ${email}</p>
        <p><strong> Country:</strong> ${country}</p>
        <p><strong> Departure:</strong> ${departure}</p>
        <p><strong> Return:</strong> ${returnDate}</p>
        <p><strong> Travel Type:</strong> ${travelType}</p>

        <p style="margin-top:15px;">
             Have an amazing trip!
        </p>
    `;
});