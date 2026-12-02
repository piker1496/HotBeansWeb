function ValidateVacancyForm() {
    const form = document.forms["VacancyApplicationForm"];
    let isValid = true;

   
    const setError = (id, message) => {
        document.getElementById(id).textContent = message;
        if (message) isValid = false;
    };

    
    const fname = form["fname"].value.trim();
    setError("fNameError", fname === "" ? "Please enter your first name" : "");

  
    const sname = form["sname"].value.trim();
    setError("sNameError", sname === "" ? "Please enter your last name" : "");

    
    const isYes = document.getElementById("ukResidentYes").checked;
    const isNo = document.getElementById("ukResidentNo").checked;
    setError("ukResidentError", (!isYes && !isNo) ? "Please indicate UK residency" : "");

    
    const telNo = form["telNo"].value.trim();
    if (telNo === "") {
        setError("telNoError", "Enter your telephone number");
    } else if (!/^0\d{10}$/.test(telNo)) {
        setError("telNoError", "Enter 11 digits starting with 0");
    } else {
        setError("telNoError", "");
    }

   
    if (isValid) {
        window.location.href = "thankyou.html";
    }

    return false;
}