const userLink=document.querySelector('#user-link');
const userName=document.querySelector('#user-name');

fetch('/profile')
.then(res=>{
    if(!res.ok)throw new Error('Not logged in');
    return res.json();
})
.then(data=>{
    userName.textContent=data.user.name;
})
.catch(()=>{
    userName.textContent='';
});
