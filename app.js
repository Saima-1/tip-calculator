


function calculate(){
    let amount = +document.getElementById("amount").value;
  let tip = +document.getElementById("tip").value
  let perc=+(tip/100)*amount;
  let total= amount + perc;
 let para = document.getElementById("para").innerHTML= "<b>Total: Pkr </b>"+total +'/-';
}