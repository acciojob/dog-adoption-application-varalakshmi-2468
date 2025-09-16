//your code here
document.getElementById('adoptionForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const hasLivedWithDog = document.getElementById('checkbox').checked;
    const multiSelect = document.getElementById('multiSelect');
    const selectedBreeds = Array.from(multiSelect.selectedOptions).map(option => option.value);

    if (!name || !phone || !address || selectedBreeds.length === 0) {
        alert("Please fill in all fields and select at least one breed.");
        return;
    }

    const formData = {
        name,
        phone,
        address,
        hasLivedWithDog,
        selectedBreeds
    };

    console.log("Form Submitted:", formData);
    alert("Form submitted successfully!");
    
    // Optionally reset the form
    // this.reset();
});
