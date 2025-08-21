const colorForm = document.getElementById('color-form');
const radioButtons = document.querySelectorAll('input[name="color"]');
const nameInput = document.getElementById('name-input');
const nameOutput = document.getElementById('name-output');
const validationInput = document.getElementById('validation-input');
const fontSizeControl = document.getElementById('font-size-control');
const textSpan = document.getElementById('text');

radioButtons.forEach(radio => {
    radio.addEventListener('change', function() {
        if (this.checked) {
            document.body.style.backgroundColor = this.value;
        }
    });
});

document.body.style.backgroundColor = 'red';

nameInput.addEventListener('input', function() {
    const inputValue = this.value.trim();
    if (inputValue === '') {
        nameOutput.textContent = 'незнайомець';
    } else {
        nameOutput.textContent = inputValue;
    }
});

validationInput.addEventListener('blur', function() {
    const requiredLength = parseInt(this.getAttribute('data-length'));
    const currentLength = this.value.length;
    
    this.classList.remove('valid', 'invalid');
    
    if (currentLength === requiredLength) {
        this.classList.add('valid');
    } else {
        this.classList.add('invalid');
    }
});


fontSizeControl.addEventListener('input', function() {
    const fontSize = this.value + 'px';
    textSpan.style.fontSize = fontSize;
});

textSpan.style.fontSize = fontSizeControl.value + 'px';