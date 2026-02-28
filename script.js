document.getElementById("appointmentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let service = document.getElementById("service").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;

    if (name && service && date && time) {
        document.getElementById("message").innerHTML =
            "✅ Appointment booked successfully for <b>" + service +
            "</b> on <b>" + date + "</b> at <b>" + time + "</b>.";
        
        document.getElementById("appointmentForm").reset();
    } else {
        document.getElementById("message").innerHTML =
            "❌ Please fill all details.";
    }
});