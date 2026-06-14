let userinput=document.querySelector('#usernumber');
let button=document.querySelector('#button');
let message=document.querySelector('#resuldinfo');

// Computer nunber genaration
let computernum=Math.floor(Math.random()*1)+1;

// usernumber find
button.addEventListener('click',function(){
    let usernumber=Number(userinput.value);
    checkcondition(usernumber,computernum);
    userinput.value='';
});

let checkcondition=(usernumber,computernum)=>{
    if(!usernumber||usernumber>100||usernumber<1){
        message.innerText="Please enter a valid number between 1 and 100!";
        message.style.color="orange";
    }else{
        if(usernumber===computernum){
            console.log("yes");
            message.innerText=`🎉 Correct! The number was ${computernum}!`;
            message.style.color="green";
        }else{
            console.log("no");
            message.innerText="Wrong! please enter another number";
            message.style.color="red";
        }
    }
}

