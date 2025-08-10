// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
listaNombres=[];
function agregarAmigos(){
    let nombreAmigo = document.getElementById('amigo').value;
    if (nombreAmigo ==""){
        alert('debes ingresar un nombre');
    }else {
        listaNombres.push(nombreAmigo);
    }
    actualizarAmigo();
    document.getElementById('amigo').value = "";
    console.log(nombreAmigo);
    console.log(listaNombres);
}
function actualizarAmigo(){
    let listaHTML = document.getElementById('listaAmigos');
    listaHTML.innerHTML="";
     for (let i = 0; i < listaNombres.length; i++){
        let nuevoItem = document.createElement("li");
        nuevoItem.textContent = listaNombres[i];
        listaHTML.appendChild(nuevoItem);
     }
}
function sortearAmigo(){
    let listaHTML = document.getElementById('listaAmigos');
    listaHTML.innerHTML="";
    let tamaño =listaNombres.length;
    if (tamaño==0){
        alert('No se ha ingresado ningun nombre para sortear el amigo secreto');
    }else {
        let indiceGenerado = Math.floor(Math.random()*tamaño);
        let amigoSorteado = listaNombres[indiceGenerado];
        let resultadoHTML = document.getElementById("resultado");
        resultadoHTML.innerHTML = `¡El amigo sorteado es: ${amigoSorteado}! 🎉`;

    }
}