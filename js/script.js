 document.getElementById("botaoEnviar").addEventListener("click",validaFormulario)

function validaFormulario(){

   if(document.getElementById("nome").value != "" &&          document.getElementById("email").value != "" &&
      document.getElementById("telefone").value != "")  { 
    
alert("Prontinho! Você receberá novidades por email.")
   
   }else{

     alert("Por favor, prencha os campos nome e email!")
     }
}