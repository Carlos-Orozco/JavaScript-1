let menu = (prompt("Menu:\n1= Carne asada \n2= Pollo a la plancha \n3= Pasta \n4= Ensalada \n\n Ingrese el número del pedido."
));
if (menu == null){
    console.log (alert("Gracias por su visita."))
    } else {

    switch (parseInt(menu)) {
        case 1: 
            console.log("La carne asada tiene un valor de: $68.000 pesos")
        break;

        case 2:
            console.log("El pollo a la plancha tiene un valor de $46.000 pesos")
        break;

        case 3:
            console.log("La pasta tiene un valor de $42.000 pesos");
        break;

        case 4:
            console.log("La ensalada tiene un costo de $22.000 pesos")
        break;

        default:
            console.log("El número seleccionado, no esta en el menu.");
    }
    };
