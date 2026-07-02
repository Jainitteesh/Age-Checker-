// Function to check eligibility based on age
// This function demonstrates the use of variables, function, and if-else statements
function checkEligibility() {
    // VARIABLE: Get references to HTML elements
    // getElementById is used to access the input field and result display area
    const ageInput = document.getElementById('age');
    const resultDiv = document.getElementById('result');
    
    // VARIABLE: Store the entered age value after converting it to a number
    // parseFloat converts the string input to a number
    const age = parseFloat(ageInput.value);
    
    // VARIABLE: Initialize an empty string to store the result message
    let resultMessage = '';
    
    // IF-ELSE STATEMENT: Check if the input is valid
    // This validates that the user entered a valid number
    if (isNaN(age) || age < 0) {
        resultMessage = 'Please enter a valid age.';
        resultDiv.className = 'result error';
    } 
    // IF-ELSE STATEMENT: Check eligibility conditions
    else {
        // Check if age is 16 or above for driving eligibility
        if (age >= 16) {
            resultMessage = 'Eligible to Drive (Learner\'s License).';
            resultDiv.className = 'result warning';
        }
        
        // Check if age is 18 or above for voting eligibility
        if (age >= 18) {
            resultMessage = 'Eligible to Vote.';
            resultDiv.className = 'result success';
        }
        
        // Check if age is 21 or above for passport eligibility
        // This adds to the existing message if age is 21+
        if (age >= 21) {
            resultMessage += ' Eligible to Apply for a Passport.';
        }
        
        // If none of the above conditions are met (age < 16)
        if (age < 16) {
            resultMessage = 'Not eligible for voting or driving.';
            resultDiv.className = 'result error';
        }
    }
    
    // Display the result in the result div
    resultDiv.textContent = resultMessage;
}
