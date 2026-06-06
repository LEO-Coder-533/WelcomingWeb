function welcoming(username = "User") {
  document.getElementById("message").innerHTML = `Welcome ${username}`;
  console.log(`Welcome ${username}`);
}
function checkInput(){
  let Inputvalue = document.getElementById("text").value.trim()
  if(Inputvalue === ""){
    welcoming()
  } else{
    welcoming(Inputvalue)
  }
}