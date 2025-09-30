let passElement=document.querySelector(".input");
let genbtn=document.querySelector(".generate");
let copybtn=document.querySelector(".copy");





let uppercase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowercase="abcdefghijklmnopqrstuvwxyz";
let numbers="0123456789";
copybtn.disabled=true;

let alllet=uppercase+lowercase+numbers;
length=12;

genbtn.addEventListener("click",()=>{
    let password="";
    while (password.length<length){
     password = password + alllet[Math.floor(Math.random()*alllet.length)];
     passElement.value=password;


    }
    copybtn.disabled=false;
})
copybtn.addEventListener("click",()=>{
        passElement.select();
        document.execCommand("copy");
       setTimeout(() => {
        // passElement.value="password copied to clipboard";
        passElement.value="copied !!!!";
        passElement.style.color="red";
        
        
        setTimeout(() => {
            passElement.value="";
            copybtn.disabled=true;
            passElement.style.color="";
        }, 1000);
    }, 1500);


    

})
