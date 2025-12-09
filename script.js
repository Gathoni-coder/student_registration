
const form = document.getElementById('regForm');

form.addEventListener('submit', function(event) {
    if (!form.checkValidity()) {
        event.preventDefault();
        alert("Please fill all fields correctly before submitting.");
    }
});
