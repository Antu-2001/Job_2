document.getElementById('date').innerHTML=new Date().toDateString();
setInterval(()=>{
  document.getElementById('time').innerHTML=new Date().toLocaleTimeString();
}
)

// formvalidation_signup
function formvalidation(){
  let a = document.getElementById('f_name').value.trim();
  let b = document.getElementById('l_name').value.trim();
  let c = document.getElementById('phone').value.trim();
  let d = document.getElementById('email').value.trim();
  let e = document.getElementById('u_name').value.trim();
  let f = document.getElementById('password').value.trim();

  if (a!=='' && b!=='' && c.length==11 && d.includes('@') && d.includes('.') && e!=='' && f!=='')
    {
    window.alert('Succesfull')
    }else{
      window.alert('Please fill all filed')
    }
  }

  // formvalidation_login
  function validateform(){
    let x = document.getElementById('l_u_name').value.trim();
    let y = document.getElementById('l_password').value.trim();

    if (x!=='' && y!=='')
    {
      window.alert('Login Succesful')
    }else{
      window.alert('Input valid username and password')
    }
  }