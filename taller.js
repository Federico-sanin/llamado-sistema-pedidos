

//pedidos

let pedidos =[
    {
        id_pedido : 1,
        nombre_cliente : "Carlos",
        items : "Ajiaco + botella de agua + cocacola",
        total : 65000,
        estado : "Entregado"
    },
    {
        id_pedido : 2,
        nombre_cliente : "Claudia",
        items : "Ajiaco + botella de agua",
        total : 60000,
        estado : "Pendiente"
    }

]

function crear_pedido (nombre_cliente,items,total, estado){
    let id_pedido = pedidos.length +1
    let pedido = {
        id_pedido : id_pedido,
        nombre_cliente : nombre_cliente,
        items : items,
        total : total,
        estado : estado
    }

    pedidos.push(pedido)
}
crear_pedido("federico", "Cocacola + Bandeja paisa", 50000, "Pendiente")
console.log("Estos son todos los pedidos:")
console.log(pedidos)



//Cambiar estado del pedido
let cambio_estado = "Entregado"
let id = 2
pedidos[id-1].estado = cambio_estado
console.log("Este es el pedido editado:")
console.log(pedidos[id-1])


// filtrar por estado
let estado_pedido = "Entregado"
let filtrar_por_estados= pedidos.filter(i => i.estado === estado_pedido)
console.log("Estos son los pedidos que se encuentran en estado " + estado_pedido)
console.log(filtrar_por_estados)