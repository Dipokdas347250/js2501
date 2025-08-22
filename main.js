


let one2 = document.querySelector(".one2");
let h1 = document.querySelector("h1");
let one3 = document.querySelector(".one3");
let out = document.querySelector(".out");
let open = document.querySelector(".open");
let ul = document.querySelector("ul");
let clock = document.querySelectorAll(".clock");
let five = document.querySelector(".five");



one3.addEventListener("click", ()=>{
    one2.classList.toggle("one4");
    
    if (one2.classList.contains("one4")) {
        ul.style.display = "block";
        ul.style.display = "flex";
        open.style.display = "none";
        out.style.display = "block";
        h1.style.color = "#e67e22";

    } else {
        
        ul.style.display = "none";
        open.style.display = "block";
        out.style.display = "none";
          h1.style.color = "#000";
       
    }   
    
})

 clock.forEach((item)=>{
        let number = 0; 
     let stop = setInterval(()=>{
     
         if(number < item.dataset.number){
             number++;
             item.innerHTML = number;
                item.style.backgroundColor = "green";
             
            }else{
             item.style.backgroundColor = "red";
             clearInterval(stop);
             
         }
       
     },100)
 })

 let decre = document.querySelector(".decre");
 let incre = document.querySelector(".incre");
 let up = document.querySelector(".up");
 let three2 = document.querySelector(".three2");
 




 incre.addEventListener("click", ()=>{
    let number = Number(up.innerHTML);
    if( number < 10){
        up.innerHTML = number + 1;
    }else{
        three2.style.backgroundColor = "red";

    }
    
    
 })
 decre.addEventListener("click", ()=>{
    let number = Number(up.innerHTML);
    if( number > 0){
        up.innerHTML = number - 1;
    }else{
        alert("Sorry, Zero Limit");
        three2.style.backgroundColor = "green";
        
    }
    
    
 })

 let body = document.querySelector("body");
 let one1 = document.querySelector(".one1");


 one1.addEventListener("click",()=>{
    if(body){
        body.style.backgroundColor = "#000";
        
    }
    
 })

 

    



