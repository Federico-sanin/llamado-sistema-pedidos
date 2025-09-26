// 3. Reportes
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

