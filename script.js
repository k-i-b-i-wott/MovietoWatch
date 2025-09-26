document.addEventListener("DOMContentLoaded", function () {
    const list = document.querySelector("#movie-list ul")
    const forms = document.forms

    // delete and update movies
    list.addEventListener("click", function (e) {
        // Handle clicks on delete button or its children
        if (e.target.className == 'delete' || e.target.closest('.delete')) {
            const li = e.target.closest('li');
            li.parentNode.removeChild(li);
        }
       
        if (e.target.className == 'update' || e.target.closest('.update')) {
            const li = e.target.closest('li');
            const movieNameSpan = li.querySelector('.name');
            const currentName = movieNameSpan.textContent;
            
           
            const input = document.createElement('input');
            input.type = 'text';
            input.value = currentName;
            input.className = 'edit-input';
           
            movieNameSpan.style.display = 'none';
            li.insertBefore(input, movieNameSpan.nextSibling);
            
           
            input.focus();
            input.select();
            
            function saveEdit() {
                const newName = input.value.trim();
                if (newName !== '') {
                    movieNameSpan.textContent = newName;
                }
                movieNameSpan.style.display = 'inline';
                input.remove();
            }
            
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    saveEdit();
                }
            });
            
            input.addEventListener('blur', function() {
                saveEdit();
            });
        }
    })

    //add movie
    const addMovieForm = forms['add-movie']
    addMovieForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // create elements
        const value = addMovieForm.querySelector('input[type="text"]').value;

        // check if the input is empty
        if (!value) {
            alert("Please enter a movie name!");
            return;
        }

        const li = document.createElement('li');
        const movieName = document.createElement('span')
        const buttonContainer = document.createElement('div')
        const deleteBtn = document.createElement('span')
        const updateBtn = document.createElement('span')

        // adding content
        movieName.textContent = value;
        deleteBtn.textContent = 'Delete';
        updateBtn.innerHTML = '<i class="fa-solid fa-pen-fancy"></i>';

        // adding classes
        movieName.classList.add('name');
        deleteBtn.classList.add('delete');
        updateBtn.classList.add('update');

        // append buttons to the container div
        buttonContainer.appendChild(updateBtn);
        buttonContainer.appendChild(deleteBtn);

        // append to DOM
        li.appendChild(movieName);
        li.appendChild(buttonContainer);
        list.appendChild(li);
        // reset the form
        addMovieForm.reset();
    })

})