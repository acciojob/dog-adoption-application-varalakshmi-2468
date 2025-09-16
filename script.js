document.getElementById('adoptionForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const checkbox = document.getElementById('checkbox').checked;
    const multiSelect = document.getElementById('multiSelect');
    const selectedBreeds = Array.from(multiSelect.selectedOptions).map(option => option.value);

    // Build the form data object exactly as expected
    const formData = {
        name: name,
        phone: phone,
        address: address,
        checkbox: checkbox,
        multiSelect: selectedBreeds
    };

    console.log(formData);

    // Normally here you would submit or process the data further
});