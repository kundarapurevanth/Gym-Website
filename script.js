function openLogin(){
  document.getElementById("authModal").style.display="block";
}

function toggleForm(){
  alert("Register form can be added here");
}

window.onclick=function(e){
  if(e.target.className==="modal"){
    e.target.style.display="none";
  }
}

