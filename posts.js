const apiPosts = 'http://127.0.0.1:8001/api';

$(document).ready(function () {

    function getToken() {
        return localStorage.getItem('token');
    }

    function checkLogin() {
        if (!getToken()) {
            alert('Debes iniciar sesión primero');
            window.location.href = 'login.html';
        }
    }

    checkLogin();

    $("#logoutBtn").click(function () {
        localStorage.removeItem('token');
        window.location.href = 'login.html';
    });

    function cargarPosts() {
        $.ajax({
            url: apiPosts + '/posts',
            type: 'GET',
            headers: {
                'Authorization': 'Bearer ' + getToken(),
                'Accept': 'application/json'
            },
            success: function (res) {
                const lista = $("#postsList");
                lista.empty();

                if (!res || res.length === 0) {
                    lista.append('<li>No hay posts disponibles</li>');
                    return;
                }

                res.forEach(post => {
                    lista.append(`
                        <li class="post-item">
                            <h3>${post.titulo}</h3>
                            <p>${post.contenido}</p>
                            <small>Autor: ${post.autor}</small>
                            <hr>
                        </li>
                    `);
                });
            },
            error: function (xhr) {
                console.error('Error GET posts:', xhr.responseJSON || xhr.statusText);
                alert('No se pudieron cargar los posts. Revisá si el token sigue activo.');
            }
        });
    }

    cargarPosts();

    $("#postForm").submit(function (e) {
        e.preventDefault();

        const data = {
            titulo: $("#titulo").val(),
            contenido: $("#contenido").val()
        };

        $.ajax({
            url: apiPosts + '/posts',
            type: 'POST',
            data: JSON.stringify(data),
            contentType: 'application/json',
            headers: {
                'Authorization': 'Bearer ' + getToken(),
                'Accept': 'application/json'
            },
            success: function (res) {
                console.log('Post creado:', res);
                $("#mensajePost").text('✅ Post creado exitosamente').css('color', 'green');
                $("#postForm")[0].reset();
                cargarPosts();
            },
            error: function (xhr) {
                console.error('Error POST post:', xhr.responseJSON || xhr.statusText);
                $("#mensajePost").text('❌ Error al crear el post').css('color', 'red');
            }
        });
    });

});
