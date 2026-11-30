const enemigoBase={vida:100,ataque:20,velocidad:5,armadura:10,inventario:[]};

function clonarEnemigo(base){
  return {...base,inventario:[...base.inventario]};
}

const rapido=clonarEnemigo(enemigoBase);
rapido.velocidad=10;
rapido.inventario.push('Poción');

console.log('Base:',enemigoBase);
console.log('Rápido:',rapido);
