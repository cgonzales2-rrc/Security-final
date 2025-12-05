const kpopFormNode = document.querySelector("#kpopSurveyForm");

kpopFormNode.addEventListener("submit", (eventObj) => {
    // stop the default behaviour of the form submit event  
    eventObj.preventDefault();

    const inputsAreValid = validateForm();

    if(inputsAreValid) {
        kpopFormNode.submit();
    } else {
        console.warn("Invalid inputs");
    }
});

function validateForm(){
    let inputsValid = true;

    // Checks if all the inputs are valid.
    const nameValidNode = document.querySelector("#user-name");
    const nameValid = textValidated(nameValidNode.value, "name")

    const ageValidNode = document.querySelector("#age");
    const ageValid =  numberValidated(ageValidNode.value);

    const dateValidNode = document.querySelector("#start");
    const dateValid = dateValidated(dateValidNode.value);

    const emailValidNode = document.querySelector("#email");
    const emailValid = emailValidated(emailValidNode.value);

    const groupValidNode = document.querySelector("#fav-group");
    const groupValid = textValidated(groupValidNode.value, "group");

    const cboxValidNode = document.querySelectorAll("input[name='checkbox-choice']");
    const cboxValid = cboxValidated(cboxValidNode);

    const radioValidNode = document.querySelectorAll("input[name='radio-choice']");
    const radioValid = radioValidated(radioValidNode);

    const dropdownValidNode = document.querySelector("#dropdown-menu");
    const dropdownValid = dropdownValidated(dropdownValidNode.value);

    // Displays an error if any are invalid, and clears it if there are no errors.
    if(!nameValid["isValid"]){
        inputsValid = false;
        nameValid["errorMessages"].forEach(m => {
            displayInputError("#nameError", m)
        });
    }else{
        clearError("#nameError");
    }

    if(!ageValid["isValid"]){
        inputsValid = false;
        ageValid["errorMessages"].forEach(m => {
            displayInputError("#ageError", m)
        });
    }else{
        clearError("#ageError");
    }

    if(!dateValid["isValid"]){
        inputsValid = false;
        dateValid["errorMessages"].forEach(m => {
            displayInputError("#dateError", m)
        });
    }else{
        clearError("#dateError");
    }

    if(!emailValid["isValid"]){
        inputsValid = false;
        emailValid["errorMessages"].forEach(m => {
            displayInputError("#emailError", m)
        });
    }else{
        clearError("#emailError");
    }

    if(!groupValid["isValid"]){
        inputsValid = false;
        groupValid["errorMessages"].forEach(m => {
            displayInputError("#groupError", m)
        });
    }else{
        clearError("#groupError");
    }

    if(!cboxValid["isValid"]){
        inputsValid = false;
        cboxValid["errorMessages"].forEach(m => {
            displayInputError("#checkboxError", m)
        });
    }else{
        clearError("#checkboxError");
    }

    if(!radioValid["isValid"]){
        inputsValid = false;
        radioValid["errorMessages"].forEach(m => {
            displayInputError("#radioError", m)
        });
    }else{
        clearError("#radioError");
    }

    if(!dropdownValid["isValid"]){
        inputsValid = false;
        dropdownValid["errorMessages"].forEach(m => {
            displayInputError("#dropdownError", m)
        });
    }else{
        clearError("#dropdownError");
    }

    return inputsValid;
}

function textValidated(textNode, type){
    let textValid = true;
    const errorMessages = [];
    // Picks up the user response in the intended node.
    let isAlphabetic = /^[A-Za-z]+$/.test(textNode);

    // Tests whether the text is empty or alphabetic.
    if (textNode.trim().length <= 0){
        textValid = false;
        errorMessages.push("Cannot leave " + type + " blank.");
    } else if (!isAlphabetic){
        textValid = false;
        errorMessages.push("Please enter a valid " + type + ".");
    }

    return {isValid: textValid, errorMessages: errorMessages};
}

function emailValidated(emailNode){
    let emailValid = true;
    const errorMessages = [];
    // Tests if the input follows an email format.
    const emailPattern = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i; 
    let emailFollowsPattern = emailPattern.test(emailNode)
    
    if (!emailFollowsPattern){
        emailValid = false;
        errorMessages.push("Please enter a valid email.");
    }

    return {isValid: emailValid, errorMessages: errorMessages};
}

function numberValidated(numberNode){
    let numberValid = true;
    const errorMessages = [];

    // Tests if the user put a Valid Age
    if(numberNode <= 0 || numberNode > 120){
        numberValid = false;
        errorMessages.push("Please enter a valid age.");
    }
    
    return {isValid: numberValid, errorMessages: errorMessages};
}

function radioValidated(radioNode){
    let radioValid = false;
    const errorMessages = [];

    // Checks if any are selected.
    radioNode.forEach(c => {

        if(c.checked){
            radioValid = true;
            
        }
    });

    if(!radioValid) {
        errorMessages.push("Please select one option.");
    }

    return {isValid: radioValid, errorMessages: errorMessages};
}

function cboxValidated(cboxNode){
    let cboxValid = false;
    const errorMessages = [];
    // Checks if all options are empty.
    cboxNode.forEach(c => {
        if(c.checked){
            cboxValid = true;
        }
    });

    if(!cboxValid) {
        errorMessages.push("Please select at least one option.");
    }

    return {isValid: cboxValid, errorMessages: errorMessages};
}

function dateValidated(dateNode){
    let dateValid = true;
    const errorMessages = [];
    const selectedDate = new Date(dateNode)
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    // Checks if there was a date chosen or if the date is in the future.
    if (!dateNode){
        dateValid = false;
        errorMessages.push("Please Select a Date.");
    }
    if(selectedDate > currentDate){
        dateValid = false;
        errorMessages.push("Date Cannot be in the Future");
    }

    return {isValid: dateValid, errorMessages: errorMessages};
}

function dropdownValidated(drowpdownNode){
    let dropdownValid = true;
    const errorMessages = [];

    // Checks whether the default is still chosen.
    if (drowpdownNode == "default"){
        dropdownValid = false;
        errorMessages.push("Please Select one of the options.");
    }

    return {isValid: dropdownValid, errorMessages: errorMessages};
}

function displayInputError(spanElement, message) {
    const errorDisplayNode = document.querySelector(spanElement);
    errorDisplayNode.textContent = message;
    errorDisplayNode.style.display = "block";

    // add aria role for alerts because HTML has no "alert" semantic element
    errorDisplayNode.setAttribute("role", "alert");
}

function clearError(spanElement){
    // Clears error span.
    const errorDisplayNode = document.querySelector(spanElement);
    errorDisplayNode.textContent = "";
    errorDisplayNode.style.display = "none";

    // Remove aria alert.
    errorDisplayNode.removeAttribute("role");
}
