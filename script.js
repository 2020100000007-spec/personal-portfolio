const form = document.getElementById('contact-form');
const status = document.getElementById('status');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    const formData = new FormData(form);
    
    fetch(form.action, {
        method: form.method,
        body: formData,
        headers: { 'Accept': 'application/json' }
    }).then(response => {
        if (response.ok) {
            status.innerText = "Message sent successfully!";
            form.reset();
        } else {
            status.innerText = "Oops! There was a problem.";
        }
    }).catch(error => {
        status.innerText = "Oops! There was a problem.";
        console.error(error);
    });
});
