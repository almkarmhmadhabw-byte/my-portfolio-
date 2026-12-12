let up = document.getElementById("up");
window.onscroll = function() {
  if (window.scrollY > 200) {
    up.style.display = "block";
  }
  else {
    up.style.display = "none";
  }
};
up.onclick = function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};


let tex = document.getElementById("p");
let text = document.getElementById("text")
let email = document.getElementById("email")
let sup = document.getElementById("sup")
let tt = document.getElementById("tt")
let sub = document.getElementById("sub");
sub.addEventListener("click", function(event) {
  event.preventDefault()
  if (text.value == "" || email.value == "" || sup.value == "" || tt.value == "") {
    tex.textContent = "please enter your data";
    tex.style.color = "red";
  }   
  else if (!email.value.includes("@")) {
    tex.textContent = "please enter @ on your email";
    tex.style.color = "orange";
  }
  else {
    tex.textContent = "thank you";
    tex.style.color = "green";
    text.value = "";
    email.value = "";
    sup.value = "";
    tt.value = "";
  }
  
});