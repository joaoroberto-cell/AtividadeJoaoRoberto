    function mostrarNome() {
        let nomeUsuario = document.getElementById('nome').value;
        if(nomeUsuario) {
            alert(`${nomeUsuario}, suas informações foram enviadas com êxito!`);
        }
        else {
            alert(`Por favor, complete todos os campos`);
        }
    }