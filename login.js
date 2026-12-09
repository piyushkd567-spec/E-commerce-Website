const loginForm=document.querySelector('#login-form');
const email=document.querySelector('#email');
const password=document.querySelector('#password');

loginForm.addEventListener('submit',async(event)=>{
    event.preventDefault();

    if(!email.value.trim()){
        alert('Enter your email');
        return;
    }

    if(!password.value){
        alert('Enter your password');
        return;
    }

    try{
        const response=await fetch('/login',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({
                email:email.value.trim().toLowerCase(),
                password:password.value
            })
        });

        const data=await response.json();

        if(response.ok&&data.user){
            sessionStorage.setItem('user',JSON.stringify(data.user));
            alert('Login successful!');
            location.replace('/');
        }else{
            alert(data.message||'Invalid email or password');
        }
    }catch(error){
        console.log(error);
        alert('Something went wrong. Please try again.');
    }
});