const pantalla = document.getElementById("pantalla");
const botones = document.querySelectorAll('button');

let expresion = '';

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const valor = boton.dataset.valor;

        switch (valor) {
            // Borrar todo 
            case 'C':
                expresion = '';
                pantalla.value = '0';
                break;
            
            // Borrar el ultimo caracter
            case '←':
                expresion = expresion.slice(0, -1);
                pantalla.value = expresion || '0';
                break;
            
            // Calcular la expresión como codigo
            case '=':
                try {
                    const resultado = eval(expresion);
                    pantalla.value = resultado;
                    expresion = String(resultado);
                } catch {
                    pantalla.value = 'Error';
                    expresion = '';
                }
                break;

            // Cualquier otro botonsito
            default:
                expresion += valor;
                pantalla.value = expresion;
        }
    });
});