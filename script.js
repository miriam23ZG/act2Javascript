document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const form = document.getElementById('userForm');
    const dataBox = document.getElementById('dataBox');
    const placeholder = document.getElementById('placeholder');
    const closeBtn = document.getElementById('closeBtn');
    const nombreInput = document.getElementById('nombre');
    
    // Capturar el evento submit del formulario
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevenir el envío del formulario
        
        // Obtener valores de los campos
        const nombre = document.getElementById('nombre').value.trim();
        const apellidos = document.getElementById('apellidos').value.trim();
        const edad = document.getElementById('edad').value;
        
        // Validar campos
        let isValid = true;
        
        // Validar nombre
        if (nombre === '') {
            document.getElementById('nombreError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('nombreError').style.display = 'none';
        }
        
        // Validar apellidos
        if (apellidos === '') {
            document.getElementById('apellidosError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('apellidosError').style.display = 'none';
        }
        
        // Validar edad
        if (edad === '' || isNaN(edad) || parseInt(edad) <= 0) {
            document.getElementById('edadError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('edadError').style.display = 'none';
        }
        
        // Si todos los campos son válidos, mostrar los datos
        if (isValid) {
            mostrarDatos(nombre, apellidos, edad);
        }
    });
    
    // Configurar el botón de cerrar
    closeBtn.addEventListener('click', function() {
        cerrarCajaDatos();
    });
    
    /**
     * Muestra los datos validados en la caja de información
     * @param {string} nombre - Nombre del usuario
     * @param {string} apellidos - Apellidos del usuario
     * @param {string} edad - Edad del usuario
     */
    function mostrarDatos(nombre, apellidos, edad) {
        // Mostrar datos en la caja
        document.getElementById('displayNombre').textContent = nombre;
        document.getElementById('displayApellidos').textContent = apellidos;
        document.getElementById('displayEdad').textContent = edad;
        
        // Ocultar placeholder y mostrar caja de datos
        placeholder.style.display = 'none';
        dataBox.style.display = 'block';
    }
    
    /**
     * Cierra la caja de datos, limpia el formulario y pone foco en el primer campo
     */
    function cerrarCajaDatos() {
        // Ocultar la caja de datos
        dataBox.style.display = 'none';
        
        // Mostrar el placeholder
        placeholder.style.display = 'block';
        
        // Limpiar el formulario
        form.reset();
        
        // Poner el enfoque en el primer campo
        nombreInput.focus();
    }
    
    // Validación en tiempo real para mejorar la experiencia de usuario
    document.getElementById('nombre').addEventListener('input', function() {
        if (this.value.trim() !== '') {
            document.getElementById('nombreError').style.display = 'none';
        }
    });
    
    document.getElementById('apellidos').addEventListener('input', function() {
        if (this.value.trim() !== '') {
            document.getElementById('apellidosError').style.display = 'none';
        }
    });
    
    document.getElementById('edad').addEventListener('input', function() {
        const edadValue = this.value;
        if (edadValue !== '' && !isNaN(edadValue) && parseInt(edadValue) > 0) {
            document.getElementById('edadError').style.display = 'none';
        }
    });
});