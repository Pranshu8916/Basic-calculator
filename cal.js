let input=document.getElementById("inputbox")
let btn=document.querySelectorAll("button")
let string=""
let arr=Array.from(btn)
arr.forEach(btns => {
    btns.addEventListener("click",(e)=>{
        if(e.target.innerHTML=="=")
        {
            string=eval(string)
            input.value=string
        }
        else if(e.target.innerHTML=="AC")
        {
            string="";
            input.value=string;
        }
        else if(e.target.innerHTML=="Del")
        {
            input.value=string.substring(0,string.length-1)
        }
        else{
            string+=e.target.innerHTML
            input.value=string
        }
    })
    
});