document.getElementById('registerForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    console.log('Formulario de registro enviado');
    
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    console.log('Datos del registro:', { fullName, email });
    
    if (!fullName || !email || !password || !confirmPassword) {
        console.log('Validación fallida: campos vacíos');
        alert('Por favor llena todos los campos');
        return;
    }
    
    console.log('Validando contraseñas...');
    if (password !== confirmPassword) {
        console.log('Las contraseñas no coinciden');
        alert('Las contraseñas no coinciden');
        return;
    }
    
    if (password.length < 6) {
        console.log('Contraseña muy corta:', password.length);
        alert('La contraseña debe tener al menos 6 caracteres');
        return;
    }
    
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Registrando...';
    submitBtn.disabled = true;
    
    console.log('Enviando petición de registro...');
    try {
        const userData = { fullName, email, password };
        const newUser = await registerUser(userData);
        console.log('Usuario registrado:', newUser);
        
        if (newUser) {
            console.log('Registro exitoso, redirigiendo a login');
            alert('¡Registro exitoso! Ahora puedes iniciar sesión');
            window.location.href = 'index.html';
        } else {
            console.log('Error al registrar: respuesta vacía');
            alert('Error al registrar usuario');
        }
    } catch (error) {
        console.error('Error en registro:', error);
        alert('Error al conectar con el servidor. Verifica que JSON Server esté corriendo.');
    }
    
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
});