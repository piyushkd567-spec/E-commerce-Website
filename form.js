const submitBtn=document.querySelector('.submit-btn');
const name=document.querySelector('#name');
const email=document.querySelector('#email');
const password=document.querySelector('#password');
const number=document.querySelector('#number');
const tac=document.querySelector('#tc');

const showAlert=(msg)=>{
    alert(msg);
};

const sendData=(path,data)=>{
    fetch(path,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(data)
    })
    .then(res=>res.json())
    .then(response=>{
        processData(response);
    })
    .catch(error=>{
        console.log(error);
        showAlert('Something went wrong. Please try again.');
    });
};
const processData=(data)=>{
    if(data.user){
        sessionStorage.setItem('user',JSON.stringify(data.user));
        alert('Account created successfully!');
        location.replace('/');
    }else{
        showAlert(data.message||'Signup failed');
    }
};

if(submitBtn){
    submitBtn.addEventListener('click',(event)=>{
        event.preventDefault();

        if(name.value.trim().length<3){
            showAlert('Name must be at least 3 characters long');
        }else if(!email.value.trim()){
            showAlert('Enter your email');
        }else if(password.value.length<8){
            showAlert('Password must be at least 8 characters long');
        }else if(!number.value.trim()){
            showAlert('Enter your phone number');
        }else if(!/^\d{10}$/.test(number.value.trim())){
            showAlert('Enter a valid 10-digit phone number');
        }else if(!tac.checked){
            showAlert('You must agree to our terms and conditions');
        }else{
            submitBtn.disabled=true;

            sendData('/signup',{
                name:name.value.trim(),
                email:email.value.trim().toLowerCase(),
                password:password.value,
                phone:number.value.trim()
            });

            setTimeout(()=>{
                submitBtn.disabled=false;
            },2000);
        }
    });
}