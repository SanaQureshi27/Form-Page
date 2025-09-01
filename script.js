function validateUsername() {
    var name = document.getElementById("username");
   
    if (name.value == "") {
        document.getElementById("error").innerHTML = "This field is required";
        return false;
    } else if (name.value.length < 3) { // Fixed variable name from username to name
        document.getElementById("error").innerHTML = "Username must be at least three characters long"; // Fixed typos
        return false;
    } else {
        document.getElementById("error").innerHTML = "";
        document.getElementById("error").style.color = "white"; // Changed to red for visibility
        return true;
    }
}
    function validateEmail() {
         var email= document.getElementById("email");
    if(email==""){
        document.getElementById("error").innerHTML= "This field is required";
        return false;
        else{
             document.getElementById("error").innerHTML = "";
        document.getElementById("error").style.color = "white"; // Changed to red for visibility
        return true;


        }
    }
}

function handleSubmit(event) {
    event.preventDefault(); // Moved to start to ensure validation runs
    if (!validateUsername() || !validateEmail()) {
        return; // Stop if validation fails
    }
}