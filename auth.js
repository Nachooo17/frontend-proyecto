const apiAuth = 'http://127.0.0.1:8000';

$(document).ready(function () {

    $("#formRegistro").submit(function (e) {
        e.preventDefault();

        const data = {
            name: $("#nombre").val(),
            email: $("#email").val(),
            password: $("#password").val(),
            password_confirmation: $("#passwordConfirm").val()
        };

        $.ajax({
            url: apiAuth + '/api/user',
            type: 'POST',
            data: JSON.stringify(data),
            contentType: 'application/json',
            headers: { 'Accept': 'application/json' },
            success: function () {
                alert('✅ Registro exitoso, ahora podés iniciar sesión');
                window.location.href = 'login.html';
            },
            error: function (xhr) {
                console.error('Error registro:', xhr.responseJSON);
                alert('❌ Error en el registro');
            }
        });
    });


    $("#formLogin").submit(function (e) {
        e.preventDefault();

        const data = {
            grant_type: 'password',
            client_id: '104',
            client_secret: 'sqFCm45xgxDbLsF6Mcn4n9YrbkyDQ2t9aUsr422p',
            username: $("#emailLogin").val(),
            password: $("#passwordLogin").val(),
            scope: ''
        };

        console.log('Datos login:', data);

        $.ajax({
            url: apiAuth + '/oauth/token',
            type: 'POST',
            data: data,
            headers: { 'Accept': 'application/json' },
            success: function (res) {
                console.log('Token recibido:', res.access_token);
                if (res.access_token) {
                    localStorage.setItem('token', res.access_token);
                    window.location.href = 'posts.html';
                } else {
                    alert('❌ Error en login');
                }
            },
            error: function (xhr) {
                console.error('Error login:', xhr.responseJSON);
                alert('❌ Credenciales incorrectas o error en el servidor');
            }
        });
    });

});
