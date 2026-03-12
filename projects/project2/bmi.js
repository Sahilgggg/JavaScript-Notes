const form = document.querySelector('form');
form.addEventListener('submit', function (e) {
    e.preventDefault();
    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const result = document.querySelector('#result');
    if (isNaN(height) || height <= 0) {
        result.innerHTML = 'Please enter a valid height';
    } else if (isNaN(weight) || weight <= 0) {
        result.innerHTML = 'Please enter a valid weight';
    } else {
        // If height is in cm, convert to meters
        const heightInMeters = height / 100;
        const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);
        result.innerHTML = `Your BMI is ${bmi}`;
    }
});