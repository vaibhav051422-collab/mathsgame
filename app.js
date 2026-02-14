let correctanswer=0;
let started=false;
let level=0;
let h2=document.querySelector("h1")
let h3=document.querySelector("h3");
let btn=document.getElementById("show")
document.addEventListener("keypress",function(){

    if(!started){
        started=true;
       
        levelup();

        

    }
    
    function levelup(){
        level++;
        document.getElementById("game-screen").classList.add("hidden");

        
         
         document.getElementById("question-screen").classList.remove("hidden")

        //   h2.innerText  =` Game Started:Level${level}`; 
          question(); 

       

    }
   




    
    function question(){
         h2.innerText  =` Game Started:Level${level}`; 
        let max = level * 5;

let num1 = Math.floor(Math.random() * max) + 1;
let num2 = Math.floor(Math.random() * max) + 1;
      document.getElementById("question-text").innerText =
    `What is ${num1} + ${num2}?`;

        correctanswer = ((num1 + num2) % 4)+1 ;
        
        btnclick()
        //btnclick fxn ye bta rha ki button click pr kya hoga

    }
     function btnclick(){
        btn.addEventListener("click",showHouses)
     }
     function showHouses(){
        document.getElementById("question-screen").classList.add("hidden");
        document.getElementById("game-screen").classList.remove("hidden");
        checkanswer();
     }
     let houses=document.querySelectorAll('.house-box');
     houses.forEach(function(house){
        house.addEventListener("click",function(){
            let userans= Number(this.getAttribute("id"));
            checkanswer(userans);

        })
        function checkanswer(choice){
            if(choice==correctanswer){
                levelup();
            }
            else{
                alert("Answer is wrong refresh to try again");
            }

            
        }
        


     })
     

        
        
        
    
   
    
    
});


