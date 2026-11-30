class HamburguesaBasica {
  getDescripcion(){ return 'Hamburguesa básica'; }
  getPrecio(){ return 6; }
}
class QuesoDecorator {
  constructor(p){ this.producto=p; }
  getDescripcion(){ return this.producto.getDescripcion()+' + queso'; }
  getPrecio(){ return this.producto.getPrecio()+1.20; }
}
class BaconDecorator {
  constructor(p){ this.producto=p; }
  getDescripcion(){ return this.producto.getDescripcion()+' + bacon'; }
  getPrecio(){ return this.producto.getPrecio()+1.50; }
}
let pedido=new HamburguesaBasica();
pedido=new QuesoDecorator(pedido);
pedido=new BaconDecorator(pedido);
console.log(pedido.getDescripcion());
console.log(pedido.getPrecio().toFixed(2)+' €');
