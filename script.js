const numero1=document.getElementById("num1")
const numero2=document.getElementById("num2")
const resultado=document.getElementById("resultado")
function suma(){
    if(numero1.value=="" || numero2.value==""){
        alert("Debes Ingresar todos los valores")
        return
    }
    else{
        num1=parseFloat(numero1.value)
        num2=parseFloat(numero2.value)
        resul=num1+num2
        resultado.innerText="Resultado es "+resul
    }
    
}
function resta(){
     if(numero1.value=="" || numero2.value==""){
        alert("Debes Ingresar todos los valores")
        return
    }
    else{
        num1=parseFloat(numero1.value)
        num2=parseFloat(numero2.value)
        resul=num1-num2
        resultado.innerText="Resultado es "+resul
    } 
}
function multiplicacion(){
     if(numero1.value=="" || numero2.value==""){
        alert("Debes Ingresar todos los valores")
        return
    }
    else{
        num1=parseFloat(numero1.value)
        num2=parseFloat(numero2.value)
        resul=num1*num2
        resultado.innerText="Resultado es "+resul 
        }
}
function division(){
    if(numero1.value=="" || numero2.value==""){
        alert("Debes Ingresar todos los valores")
        return
    }
    else {
        
        num1=parseFloat(numero1.value)
        num2=parseFloat(numero2.value)
        if(num2==0){
            resultado.innerText="Error: "+ "No se puede dividir entre CERO"
        }
        else{
            resul=num1/num2
            resultado.innerText="Resultado es "+resul 
        }
    }
}