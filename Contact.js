const form = document.getElementById('form');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const textArea = document.getElementById('textArea');
const checkBox = document.getElementById('checkBox');
const successMessage = document.getElementById("successMessage");


form.addEventListener('submit', e => {
    e.preventDefault(); 

    validateInputs();
});

const setError = (element, message) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');


    errorDisplay.innerText = message;
    inputControl.classList.add('error');
    inputControl.classList.remove('success');
}

const setSuccess = element => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');

    errorDisplay.innerText = '';
    inputControl.classList.add('success');
    inputControl.classList.remove('error');
};

const isValidEmail = email => {
    const re = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    return re.test(String(email).toLowerCase());
}

const setGroupError = (group, message) => {
    const errorDisplay = group.querySelector('.error');

    errorDisplay.innerText = message;
    group.classList.add('error');
    group.classList.remove('success');
};

const setGroupSuccess = (group) => {
    const errorDisplay = group.querySelector('.error');

    errorDisplay.innerText = '';
    group.classList.add('success');
    group.classList.remove('error');
};

let isValid = true;

const validateInputs = () => {
    
    const firstNameValue = firstName.value.trim();
    const lastNameValue = lastName.value.trim();
    const emailValue = email.value.trim();
    const textAreaValue = textArea.value.trim();
    // const checkBoxValue = checkBox.value.trim();

    if(firstNameValue === '') {
        setError(firstName, 'This field is required');
        isValid = false;
    } else {
        setSuccess(firstName);
    }

    if(lastNameValue === '') {
        setError(lastName, 'This field is required');
        isValid = false;
    } else {
        setSuccess(lastName);
    }

    if(emailValue === '') {
        setError(email, 'This field is required');
        isValid = false;
    } else if (!isValidEmail(emailValue)) {
        setError(email, 'Please provide a valid email address');
        isValid = false;
    } else {
        setSuccess(email);
    }


    if(textAreaValue === '') {
        setError(textArea, 'This field is required');
        isValid = false;
    } else {
        setSuccess(textArea);
    }

    const queryGroup = document.querySelector('.Query-group');
    const selectedQueryType = document.querySelector(
    'input[name="queryType"]:checked'
    );

    if (!selectedQueryType) {
    setGroupError(queryGroup, 'Please select a query type');
    } else {
    setGroupSuccess(queryGroup);
    }

    if(!checkBox.checked) {
        setError(checkBox, 'To submit this form, please consent to be contacted')
    } else {
        setSuccess(checkBox);
    }

    if (isValid) {
    successMessage.style.display = "block";
    form.reset();
    }

};
