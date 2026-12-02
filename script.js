//your JS code here. If required.
let counter = 0;

 document.getElementById("Increment").addEventListener("click",function(e){
        counter++;
      document.getElementById("counter").innerText = counter; 
alert("counter value: " + counter);
})

