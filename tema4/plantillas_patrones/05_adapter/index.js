class LegacyUserApi {
  find_person_by_code(id){ return {person_name:'Ana',person_age:24,code:id}; }
}

class UsuarioAdapter {
  constructor(api){ this.api=api; }
  getUser(id){
    const antiguo=this.api.find_person_by_code(id);
    return {name:antiguo.person_name,age:antiguo.person_age,id:antiguo.code};
  }
}

const usuarios=new UsuarioAdapter(new LegacyUserApi());
console.log(usuarios.getUser(10));
