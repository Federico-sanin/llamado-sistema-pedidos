let productos =[{
    id : "Producto 1",
    nombre : "Bandeja Paisa",
    precio : 45000,
    categoria : "Almuerzos"
},
{
    id : "Producto 2",
    nombre : "Ajiaco",
    precio : 40000,
    categoria : "Almuerzos"
}
]



// Agregar productos
function  agregar_productos (nombre,precio,categoria){
    let id_unico = productos.length +1
    let nuevo_producto = {
        id : "Producto" + " " + id_unico,
        nombre : nombre,
        precio : precio,
        categoria : categoria
    }
    productos.push(nuevo_producto)

}
agregar_productos("Hamburguesa",25000,"Comida rapida");
console.log(productos)

//Listar productos
function listar_productos(){
    productos.forEach(function(listar){
        console.log("Nombre: " + listar.nombre + " precio:" + listar.precio + " categoria:" + listar.categoria)
    })
}
listar_productos()

//Buscar productos por nombre o categoria
let buscar_producto = "Bandeja Paisa"
let buscar_categoria = ""
let buscar = productos.filter(i => i.nombre === buscar_producto || i.categoria === buscar_categoria)
console.log(buscar)




// 2. crear pedido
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

// 3. Reportes
//mostrar cuantos pedidos hay por estado
let reporte_pedido = "Entregado"
let reporte_por_pedidos= pedidos.filter(i => i.estado === reporte_pedido).length
console.log("En estado " + reporte_pedido + " hay " + reporte_por_pedidos + " Pedidos")
 
// calcular el total de ventas
let total_precio = 0
let filtro1 = pedidos.filter(i => i.estado === "Entregado")

for (let i = 0; i < filtro1.length; i++) {
    total_precio += filtro1[i].total
}

console.log("La suma de todos los precios en estado entragado es:", total_precio)

