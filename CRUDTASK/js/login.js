document.getElementById('togglePassword').addEventListener('click', function() {
    const passwordField = document.getElementById('password');
    const eyeIcon = document.getElementById('eyeIcon');
    
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        eyeIcon.className = 'bi bi-eye-slash';
    } else {
        passwordField.type = 'password';
        eyeIcon.className = 'bi bi-eye';
    }
});

document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    console.log('Formulario de login enviado');
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    console.log('Email:', email);
    
    if (!email || !password) {
        console.log('Validación fallida: campos vacíos');
        alert('Por favor llena todos los campos');
        return;
    }
    
    console.log('Validación OK, iniciando petición...');
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Iniciando sesión...';
    submitBtn.disabled = true;
    
    try {
        const user = await loginUser(email, password);
        console.log('Respuesta del login:', user);
        
        if (user) {
            saveSession(user);
            console.log('Sesión guardada, redirigiendo...');
            alert(`¡Bienvenido ${user.fullName}!`);
            
            if (user.role === 'admin') {
                console.log('Redirigiendo a admin dashboard');
                window.location.href = 'admin-dashboard.html';
            } else {
                console.log('Redirigiendo a user dashboard');
                window.location.href = 'user-dashboard.html';
            }
        } else {
            console.log('Credenciales inválidas');
            alert('Email o contraseña incorrectos');
        }
    } catch (error) {
        console.error('Error en login:', error);
        alert('Error al conectar con el servidor. Verifica que JSON Server esté corriendo.');
    }
    
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
});