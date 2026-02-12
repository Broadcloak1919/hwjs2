const form = document.getElementById('mainForm');

form.addEventListener('input', (event) => {
    console.log(event.target.value);
});

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const dataObject = Object.fromEntries(formData.entries());

    console.log(dataObject);
});