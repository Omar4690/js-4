var userNameInput = document.getElementById("userNameInput");
var userEmailInput = document.getElementById("userEmailInput");
var userPasswordInput = document.getElementById("userPasswordInput");

var info;
if (localStorage.getItem("users") == null) {
    info = [];
} else {
    info = JSON.parse(localStorage.getItem("users"));
}

function signUp() {
    // 1. Reset messages at the start
    document.getElementById("confMsg").classList.replace("d-block", "d-none");
    document.getElementById("faildMsg").classList.replace("d-block", "d-none");
    document.getElementById("accountexistMsg").classList.replace("d-block", "d-none");

    // 2. Run validations and existence check
    var isUserValid = userValidation();
    var isAccountExist = Exist(); // Returns true if it exists, false otherwise

    if (isUserValid == true && isAccountExist == false) {
        var user = {
            Name: userNameInput.value,
            Email: userEmailInput.value,
            Password: userPasswordInput.value,
        }
        info.push(user)
        localStorage.setItem("users", JSON.stringify(info))
        
        // Show success message
        document.getElementById("confMsg").classList.replace("d-none", "d-block");
        
        // Clear inputs after successful signup
        userNameInput.value = "";
        userEmailInput.value = "";
        userPasswordInput.value = "";
        
        // Remove validation classes
        userNameInput.classList.remove("is-valid", "is-invalid");
        userEmailInput.classList.remove("is-valid", "is-invalid");
        userPasswordInput.classList.remove("is-valid", "is-invalid");

    } else if (!isUserValid) {
        // Validation failed message (already shown by validation functions)
        document.getElementById("faildMsg").classList.replace("d-none", "d-block");
    }
    
    // Crucial: Prevent default form submission/page reload
    return false;
}

function usernameValidation() {
    var usernameAlert = document.getElementById("usernameAlert");
    // Original regex: /^[A-Za-z]{3,10}(\s?[A-Za-z]{3,10}?)$/ - Doesn't enforce starting with uppercase.
    // New regex based on alert message: "starting with uppercase"
    var nameregex = /^[A-Z][a-z]{2,}(\s[A-Z][a-z]{2,})?$/ 
    // Simplified regex that better matches the hint "Please insert at least 3 characters starting with uppercase" 
    // Original one was also only allowing letters, not a space. This one allows one space for a second name.
    
    if (nameregex.test(userNameInput.value) == true && userNameInput.value != "") {

        userNameInput.classList.add("is-valid")
        userNameInput.classList.remove("is-invalid")
        usernameAlert.classList.replace("d-block", "d-none")
        return true;
    } else {
        userNameInput.classList.add("is-invalid")
        userNameInput.classList.remove("is-valid")
        usernameAlert.classList.replace("d-none", "d-block")
        return false;
    }
}

function useremailValidation() {
    var userEmailAlert = document.getElementById("userEmailAlert");
    // Original regex: /@[a-z]{5-10}(\.com)$/ - This is incomplete and wrong. It misses the username part and has a typo {5-10}.
    // Better regex for standard email format:
    var emailregex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/

    if (emailregex.test(userEmailInput.value) == true && userEmailInput.value != "") {
        userEmailInput.classList.add("is-valid")
        userEmailInput.classList.remove("is-invalid")
        userEmailAlert.classList.replace("d-block", "d-none")
        return true;
    } else {
        userEmailInput.classList.add("is-invalid")
        userEmailInput.classList.remove("is-valid")
        userEmailAlert.classList.replace("d-none", "d-block")
        return false;
    }
}

function userPasswordValidation() {
    var userPasswordAlert = document.getElementById("userPasswordAlert");
    // Original regex: /^[A-Za-z0-10].*$/ - This is too simple and incorrect. It requires a letter/number 0-10 at the start.
    // New regex based on alert message: "at least 8 characters numbers and letters"
    var Passwordregex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/ // At least 8 characters, one letter, one number.
    
    if (Passwordregex.test(userPasswordInput.value) == true && userPasswordInput.value != "") {
        userPasswordInput.classList.add("is-valid")
        userPasswordInput.classList.remove("is-invalid")
        userPasswordAlert.classList.replace("d-block", "d-none")
        return true;
    } else {
        userPasswordInput.classList.add("is-invalid")
        userPasswordInput.classList.remove("is-valid")
        userPasswordAlert.classList.replace("d-none", "d-block")
        return false;

    }
}

function userValidation() {
    // Calling them here will add the validation classes/alerts even if they are false.
    var isNameValid = usernameValidation();
    var isEmailValid = useremailValidation();
    var isPasswordValid = userPasswordValidation();

    if (isNameValid && isEmailValid && isPasswordValid) {
        return true;
    } else {
        return false;
    }
}

function Exist() {
    var accountexistMsg = document.getElementById("accountexistMsg");
    accountexistMsg.classList.replace("d-block","d-none"); // Hide it before checking
    
    for (var i = 0; i < info.length; i++){
        // Fix: Use correct case-sensitive properties (Name, Email) and correct method name (toLowerCase)
        if (info[i].Name.toLowerCase() == userNameInput.value.toLowerCase() || info[i].Email.toLowerCase() == userEmailInput.value.toLowerCase()) {
            
            // Show message and indicate account exists
            accountexistMsg.classList.replace("d-none","d-block");
            
            // Optionally, highlight the fields that caused the conflict
            if(info[i].Name.toLowerCase() == userNameInput.value.toLowerCase()) {
                userNameInput.classList.add("is-invalid");
            }
            if(info[i].Email.toLowerCase() == userEmailInput.value.toLowerCase()) {
                userEmailInput.classList.add("is-invalid");
            }
            
            return true; 
        }
    }
    return false; 
}

var username = localStorage.getItem("sessionUsername");

function login(){
    var LoginEmail = document.getElementById("LoginEmail");
    var LoginPassword = document.getElementById("LoginPassword");
    var loginBtn = document.getElementById("loginBtn");
    var wrongMsg = document.getElementById("wrongMsg");
    var fillMsg = document.getElementById("fillMsg");

    
    wrongMsg.classList.replace("d-block", "d-none");
    fillMsg.classList.replace("d-block", "d-none");
    loginBtn.removeAttribute("href"); 
    
    if(LoginEmail.value == "" || LoginPassword.value == ""){
        fillMsg.classList.replace("d-none" , "d-block");
        return false;
    }
    
    var loginSuccessful = false;
    
    for (var i = 0; i < info.length ; i++){
        if(info[i].Email.toLowerCase() == LoginEmail.value.toLowerCase() && 
        info[i].Password.toLowerCase() == LoginPassword.value.toLowerCase() ){

            localStorage.setItem("sessionUsername" , info[i].Name) 
            loginBtn.setAttribute("href" , "home.html")
            loginSuccessful = true;
            break; 
        }
    }
    
    if (!loginSuccessful) {
        wrongMsg.classList.replace("d-none", "d-block");
        return false;
    }
    
    return false;
}

function displayWelcomeUser(){
    var sessionUsername = localStorage.getItem("sessionUsername");
    if(sessionUsername){
        document.getElementById("userName").innerHTML = "Welcome " + sessionUsername;
    } else {
        document.getElementById("userName").innerHTML = "Welcome Guest"; 
    }
}

function Logout(){
    localStorage.removeItem("sessionUsername");
}   