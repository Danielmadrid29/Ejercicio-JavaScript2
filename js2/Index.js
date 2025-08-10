function calcularCalificacion(){

const nota1 = parseFloat(document.getElementById('nota1').value);

const nota2 = parseFloat(document.getElementById('nota2').value);

const nota3 = parseFloat(document.getElementById('nota3').value);

if(isNaN(nota1) || nota1 < 0 || nota1 > 100 ||
   isNaN(nota2) || nota2 < 0 || nota2 > 100 ||
   isNaN(nota3) || nota3 < 0 || nota3 > 100 ){

    swal.fire({
        text: "por favor ingrese todas las notas",
        icon: "warning"
    });
    return;

   } 

   const promedio = (nota1 + nota2 + nota3) / 3;

   let categoria = '';

   if(promedio >=0 && promedio <=59){
    categoria = 'Reprobado';
   }else if(promedio >= 60 && promedio <=79){
    categoria = 'Bueno';
   }else if(promedio >= 80 && promedio <=89){
    categoria = 'Muy bueno';
   }else if(promedio >= 90 && promedio <=100){
    categoria = 'Sobresaliente';
   } 

   swal.fire({
      text:`la calificacion final es: ${promedio.toFixed(2)} - ${categoria}`,
      icon: "success"
   });

   


} 

function Limpiar(){
    document.getElementById("nota1").value = ""
    document.getElementById("nota2").value = ""
    document.getElementById("nota3").value = ""
}