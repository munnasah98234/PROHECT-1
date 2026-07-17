// ===============================
// Show / Hide Password
// ===============================

function togglePassword() {

    const password = document.getElementById("password");

    if (password.type === "password") {

        password.type = "text";

    } else {

        password.type = "password";

    }

}

// ===============================
// Register Form Validation
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const registerForm = document.querySelector('form[action="/register"]');

    if (registerForm) {

        registerForm.addEventListener("submit", function(e){

            const name = document.querySelector('input[name="name"]').value.trim();

            const email = document.querySelector('input[name="email"]').value.trim();

            const password = document.querySelector('input[name="password"]').value;

            const confirmPassword = document.querySelector('input[name="confirmPassword"]').value;

            const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

            if(name===""){

                alert("Name cannot be empty.");

                e.preventDefault();

                return;

            }

            if(!emailPattern.test(email)){

                alert("Enter a valid email.");

                e.preventDefault();

                return;

            }

            if(password.length<8){

                alert("Password must be at least 8 characters.");

                e.preventDefault();

                return;

            }

            if(password!==confirmPassword){

                alert("Passwords do not match.");

                e.preventDefault();

                return;

            }

        });

    }

});

// ===============================
// Login Validation
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.querySelector('form[action="/login"]');

    if(loginForm){

        loginForm.addEventListener("submit",function(e){

            const email=document.querySelector('input[name="email"]').value.trim();

            const password=document.querySelector('input[name="password"]').value;

            if(email==="" || password===""){

                alert("Please enter Email and Password.");

                e.preventDefault();

            }

        });

    }

});

// ===============================
// Loading Button
// ===============================

document.addEventListener("DOMContentLoaded",()=>{

const forms=document.querySelectorAll("form");

forms.forEach(form=>{

form.addEventListener("submit",()=>{

const btn=form.querySelector("button[type='submit']");

btn.innerText="Please Wait...";

btn.disabled=true;

});

});

});
// Toast Notification
function showToast(message){

    let toast=document.createElement("div");

    toast.className="toast";

    toast.innerText=message;

    document.body.appendChild(toast);

    toast.style.display="block";

    setTimeout(()=>{

        toast.remove();

    },3000);

}
const forms=document.querySelectorAll("form");

forms.forEach(form=>{

form.addEventListener("submit",()=>{

const btn=form.querySelector("button[type='submit']");

btn.classList.add("loading");

btn.innerHTML="Loading...";

});

});