// Datos de ejemplo de la línea SQL. La app los dibuja como tablas y la prueba crea con ellos una base de datos de verdad.
module.exports={
clientas:{col:['id','nombre','ciudad'],filas:[[1,'Ana','Sabadell'],[2,'Eva','Barcelona'],[3,'Luz','Sabadell'],[4,'Mar',null]]},
pedidos:{col:['id','clienta_id','total','estado'],filas:[[1,1,30,'pagado'],[2,1,50,'pendiente'],[3,2,20,'pagado'],[4,3,80,'pagado']]},
productos:{col:['id','nombre','precio','tipo'],filas:[[1,'Pan',2,'horno'],[2,'Queso',8,'frío'],[3,'Leche',1,'frío'],[4,'Tarta',15,'horno']]}};
