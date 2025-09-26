//Productos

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

]// Agregar productos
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

