document.addEventListener('DOMContentLoaded', function() {
    const user = getCurrentUser();
    console.log('Página new-task cargada, usuario:', user);
    
    if (!user) {
        console.log('No hay sesión, redirigiendo a login');
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('userName').textContent = user.fullName;
    
    const roleElement = document.getElementById('userRole');
    if (user.role === 'admin') {
        roleElement.textContent = 'Admin';
    } else {
        roleElement.textContent = 'Student';
    }
});

document.getElementById('createTaskForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    console.log('Formulario de crear tarea enviado');
    
    const user = getCurrentUser();
    
    const taskData = {
        title: document.getElementById('taskTitle').value.trim(),
        category: document.getElementById('taskCategory').value,
        priority: document.getElementById('taskPriority').value,
        status: document.getElementById('taskStatus').value,
        dueDate: document.getElementById('taskDueDate').value || null,
        description: document.getElementById('taskDescription').value.trim(),
        userId: user.id,
        createdAt: new Date().toISOString()
    };
    
    if (!taskData.title) {
        console.log('Validación fallida: título vacío');
        alert('Por favor ingresa un título para la tarea');
        document.getElementById('taskTitle').focus();
        return;
    }
    
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="bi bi-hourglass"></i> Saving...';
    submitBtn.disabled = true;
    
    console.log('Enviando tarea:', taskData);
    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        });
        
        if (response.ok) {
            console.log('Tarea creada exitosamente');
            if (user.role === 'admin') {
                window.location.href = 'admin-dashboard.html';
            } else {
                window.location.href = 'user-dashboard.html';
            }
        } else {
            console.log('Error en respuesta:', response.status);
            throw new Error('Error al crear la tarea');
        }
    } catch (error) {
        alert('Error al crear la tarea. Por favor intenta nuevamente.');
        console.error('Error:', error);
        
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
});