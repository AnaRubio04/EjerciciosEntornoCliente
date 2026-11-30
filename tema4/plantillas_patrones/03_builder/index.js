class OrdenadorBuilder {
  constructor(procesador,ram){
    this.pc={procesador,ram,grafica:null,segundoDisco:null,wifi:false,bluetooth:false,rgb:false};
  }
  conGrafica(v){ this.pc.grafica=v; return this; }
  conSegundoDisco(v){ this.pc.segundoDisco=v; return this; }
  conWifi(){ this.pc.wifi=true; return this; }
  conBluetooth(){ this.pc.bluetooth=true; return this; }
  conRGB(){ this.pc.rgb=true; return this; }
  build(){ return this.pc; }
}

const pc=new OrdenadorBuilder('Ryzen 7',32)
  .conGrafica('RTX 5070')
  .conSegundoDisco('2 TB')
  .conWifi()
  .build();
console.log(pc);
