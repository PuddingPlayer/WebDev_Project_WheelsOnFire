
function validateForm() {
  
  const name = document.getElementById("Name").value.trim();
  const email = document.getElementById("Email").value.trim();
  const phone = document.getElementById("Phone").value.trim();
  const message = document.getElementById("Message").value.trim();


  if (name === "") {
    alert("Please enter your name.");
    return false;
  }


  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    alert("Please enter your email address.");
    return false;
  } else if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return false;
  }

 
  const phonePattern = /^[0-9+\-\s]{7,15}$/;
  if (phone === "") {
    alert("Please enter your phone number.");
    return false;
  } else if (!phonePattern.test(phone)) {
    alert("Please enter a valid phone number.");
    return false;
  }


  if (message === "") {
    alert("Please enter a message.");
    return false;
  }
 
  
  return true;
}


