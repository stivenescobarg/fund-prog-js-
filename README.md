# Creación de Ramas
    git branch saludo
    git branch develop
    git branch feature/operadores-calcula-propina

# Moverse entre ramas
    git checkout develop
    git checkout feature/operadores-calcula-propina

# Funsion de ramas
    git merge feature/operadores-calcula-propina

# Sincronización local ---> Remoto
   
1. Crear el repositorio remoto en GitHub, con el mismo nombre de la carpeta donde trabajamos el proyecto, ponerlo publico  y copiar la URL HTTPS.

2. Abrir la terminal de Git Bash, dentro del VS code, (Opcional, pero recomendado)

3. # Agregar el proyecto local a remoto
    git remote add origin https://github.com/<tu-usuario>/<nombre-del-proyecto>

    //git remote add origin https://github.com/stivenescobarg/fund-prog-js

4. Verificar que el remoto esté correctamente vinculado:
    # Comando
        git remote -v

5. Subir los cambios locales a remoto:
    # Subir la rama develop al remoto
        git push -u origin develop

6. Una vez subido los cambios al remoto, debemos llevarlo a la rama principal, master

    # Cambiar de rama (Necesario)
         git checkout master
    # develop ---> master
        git merge develop

Esto traerá el codigo de la rama develop, a la rama master

# Desafios y aprendizaje

Si las ramas no se creaban de manera adecuada o el trabajo no se realizaba en la rama correspondiente, durante el proceso de merge surgían conflictos con frecuencia.

Aprendizaje principal: Una gestión eficiente de ramas previene conflictos, optimiza la colaboración en equipo y garantiza que el proyecto se mantenga organizado y seguro.



