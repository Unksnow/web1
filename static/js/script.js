//
/*
*/                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           
console.log(" que estai sapiando ")
let nombre = "basti"
let num1 = 1
let num2 = 5
let resultado = num1 + num2
console.log(resultado)
console.log(nombre)


function saludo(){
    console.log("saludando desde la funcion" + nombre)
}
if (nombre == "basti"){
    saludo()
}

//let usuario = document.getElementById("usuarioInput").value
//console.log(usuario)

// and == &&
// or == ||

let datosUsuarioAdmin ={
    "nombreCompleto":"Bastian Martinez",
    "usuario":"troll",
    "password":"troll123ñ",
    "estado":true

}

window.onload = function(){
    if (window.location.pathname.endsWith("home.html")){
        let usuariologin = JSON.parse(localStorage.getItem("datosUsuario"))
        if(usuariologin.estadoLogin){
            document.getElementById("poner id").textContent = "Bienvenido" + usuariologin.nombre
            
        }
    }
}

function datosUsuario(){
    let usuario = document.getElementById("usuarioInput").value
    let password = document.getElementById("PasswordInput").value


    if (usuario == ""||password == ""){
      alert("el usuario no puede estar vacio")
    }
    else if(usuario.lenght <3 || password.lenght <3){
        alert("Los campos deben ser mayor a 3")
    }
    else if(usuario == datosUsuarioAdmin.usuario && password == datosUsuarioAdmin.password){
        let usuarioLogeado={
            "nombre":datosUsuarioAdmin.nombreCompleto,
            "estadoLogin":datosUsuarioAdmin.estado
        }
        localStorage.setItem("datosUsuario",JSON.stringify(usuarioLogeado))
        window.location.href="home.html"
    }  

}





