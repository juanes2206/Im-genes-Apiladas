Document.addEventListener('DOMContentLoaded', () => {
    // --- Lógica del Modo Oscuro/Claro ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    /**
     * Actualiza el icono y los estilos del botón de cambio de tema
     * basándose en el tema actual.
     * @param {string} theme - El tema actual ('light-mode' o 'dark-mode').
     */
    const updateThemeIcon = (theme) => {
        themeToggle.innerHTML = ''; // Limpiar el contenido actual del botón
        const icon = document.createElement('i'); // Crear un nuevo elemento de icono

        if (theme === 'light-mode') {
            icon.classList.add('fas', 'fa-sun'); // Icono de sol para modo claro
            // Aplicar estilos de fondo y sombra específicos para el modo claro al botón
            themeToggle.style.background = 'linear-gradient(45deg, #FFD700, #FFA500)'; // Dorado a naranja
            themeToggle.style.boxShadow = '0 4px 10px rgba(255, 215, 0, 0.3)';
            themeToggle.style.color = '#fff'; // Color blanco para el icono del sol
        } else {
            icon.classList.add('fas', 'fa-moon'); // Icono de luna para modo oscuro
            // Aplicar estilos de fondo y sombra específicos para el modo oscuro al botón
            themeToggle.style.background = 'linear-gradient(45deg, #483D8B, #8A2BE2)'; // Azul oscuro a Púrpura
            themeToggle.style.boxShadow = '0 4px 10px rgba(72, 61, 139, 0.3)';
            themeToggle.style.color = '#fff'; // Color blanco para el icono de la luna
        }
        themeToggle.appendChild(icon); // Añadir el icono al botón
    };

    // Cargar el tema guardado en localStorage al cargar la página
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        // Remover cualquier clase de tema existente antes de aplicar el guardado
        body.classList.remove('light-mode', 'dark-mode');
        body.classList.add(savedTheme); // Aplicar la clase del tema guardado
        updateThemeIcon(savedTheme); // Actualizar el icono del botón según el tema
    } else {
        // Si no hay tema guardado, establecer el modo claro por defecto
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light-mode'); // Guardar 'light-mode' como predeterminado
        updateThemeIcon('light-mode'); // Actualizar el icono para el modo claro
    }

    // Añadir el event listener al botón de cambio de tema
    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            // Si actualmente está en modo claro, cambiar a oscuro
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode'); // Guardar la preferencia
            updateThemeIcon('dark-mode'); // Actualizar el icono
        } else {
            // Si actualmente está en modo oscuro, cambiar a claro
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            localStorage.setItem('theme', 'light-mode'); // Guardar la preferencia
            updateThemeIcon('light-mode'); // Actualizar el icono
        }
    });

    // --- Lógica del Proyecto 2: Imágenes Apiladas ---
    const imageCards = document.querySelectorAll('.image-card'); // Todas las tarjetas de imagen
    const selectedItemsList = document.getElementById('selected-items-list'); // La lista UL donde se mostrarán los elementos seleccionados
    const clearSelectionBtn = document.getElementById('clear-selection-btn'); // Botón para limpiar la selección
    let emptyMessage = document.querySelector('.selected-items-list .empty-message'); // Mensaje de lista vacía

    /**
     * Actualiza el mensaje de "Aún no has seleccionado nada..." en la lista de elementos seleccionados.
     * Muestra el mensaje si la lista está vacía, lo oculta si tiene elementos.
     */
    const updateEmptyMessage = () => {
        if (selectedItemsList.children.length === 0) {
            // Si no hay elementos (excepto el mensaje vacío, si existe)
            if (!emptyMessage) { // Si el mensaje no existe, lo creamos
                emptyMessage = document.createElement('li');
                emptyMessage.classList.add('empty-message');
                emptyMessage.textContent = 'Aún no has seleccionado nada...';
                selectedItemsList.appendChild(emptyMessage);
            } else {
                emptyMessage.style.display = 'block'; // Asegurarse de que sea visible
            }
        } else {
            // Si hay elementos, ocultar o remover el mensaje vacío
            if (emptyMessage) {
                emptyMessage.style.display = 'none'; // Simplemente ocultarlo es más eficiente
            }
        }
    };

    /**
     * Añade un elemento a la lista de seleccionados y actualiza la tarjeta de imagen.
     * @param {string} itemName - El nombre del elemento a añadir.
     * @param {HTMLElement} cardElement - La tarjeta de imagen HTML asociada.
     */
    const addSelectedItem = (itemName, cardElement) => {
        // Verificar si el elemento ya está en la lista para evitar duplicados
        const existingItem = selectedItemsList.querySelector(`li[data-name="${itemName}"]`);
        if (existingItem) {
            return; // Si ya existe, no hacer nada
        }

        const listItem = document.createElement('li'); // Crear un nuevo elemento LI
        listItem.setAttribute('data-name', itemName); // Almacenar el nombre en un atributo de datos
        listItem.textContent = itemName; // Establecer el texto del LI

        // Añadir icono de remover al elemento de la lista
        const removeIcon = document.createElement('i');
        removeIcon.classList.add('fas', 'fa-times-circle', 'remove-icon'); // Icono de "x"
        removeIcon.title = `Eliminar ${itemName}`; // Tooltip
        listItem.appendChild(removeIcon);

        // Añadir event listener para eliminar el elemento al hacer clic en él
        listItem.addEventListener('click', (event) => {
            // Asegurarse de que el clic no es en el icono de remover, sino en el propio LI
            if (event.target === listItem || event.target === removeIcon) {
                removeSelectedItem(itemName, cardElement);
            }
        });

        selectedItemsList.appendChild(listItem); // Añadir el LI a la lista UL
        cardElement.classList.add('selected'); // Añadir clase 'selected' a la tarjeta de imagen
        updateEmptyMessage(); // Actualizar el estado del mensaje vacío
    };

    /**
     * Elimina un elemento de la lista de seleccionados y actualiza la tarjeta de imagen.
     * @param {string} itemName - El nombre del elemento a eliminar.
     * @param {HTMLElement} cardElement - La tarjeta de imagen HTML asociada.
     */
    const removeSelectedItem = (itemName, cardElement) => {
        const itemToRemove = selectedItemsList.querySelector(`li[data-name="${itemName}"]`);
        if (itemToRemove) {
            selectedItemsList.removeChild(itemToRemove); // Eliminar el LI de la lista
        }
        cardElement.classList.remove('selected'); // Remover clase 'selected' de la tarjeta de imagen
        updateEmptyMessage(); // Actualizar el estado del mensaje vacío
    };

    // Añadir event listeners a cada tarjeta de imagen
    imageCards.forEach(card => {
        const itemName = card.dataset.name; // Obtener el nombre de la imagen del atributo data-name

        card.addEventListener('click', () => {
            if (card.classList.contains('selected')) {
                // Si ya está seleccionado, lo deseleccionamos (eliminar de la lista)
                removeSelectedItem(itemName, card);
            } else {
                // Si no está seleccionado, lo seleccionamos (añadir a la lista)
                addSelectedItem(itemName, card);
            }
        });
    });

    // Event listener para el botón "Limpiar Selección"
    clearSelectionBtn.addEventListener('click', () => {
        // Recorrer todos los elementos seleccionados y eliminarlos
        const currentSelectedItems = selectedItemsList.querySelectorAll('li:not(.empty-message)');
        currentSelectedItems.forEach(item => {
            const itemName = item.dataset.name;
            const correspondingCard = document.querySelector(`.image-card[data-name="${itemName}"]`);
            if (correspondingCard) {
                correspondingCard.classList.remove('selected');
            }
            selectedItemsList.removeChild(item);
        });
        updateEmptyMessage(); // Asegurarse de que el mensaje vacío se muestre
    });

    // Inicializar el mensaje de vacío al cargar la página (por si no hay nada seleccionado)
    updateEmptyMessage();
});