const btn1=document.getElementById('btn1');
const input2=document.getElementById('input2');
const input1=document.getElementById('input1');
const input3=document.getElementById('input3');


btn1.addEventListener('click',()=>{
    const value1=input1.value;
    const value2=input2.value;
    const value3=input3.value;
    alert(value1+"\n"+value2+"\n"+"Message: "+value3 +"\n\nForm Submitted Successfully!");
    
});


