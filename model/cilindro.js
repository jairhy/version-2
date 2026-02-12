class Cilindro{
    constructor(raio,altura){
        this.raio = raio
        this.altura = altura
    }


  calcularArea(){
    // area da base =  π . r²
     const area = 0.0
     area = Math.PI * this.raio * this.raio
     return area
  }

  calcularVolume(){
    // Area da Base =  π . r²
    // Volume Ab . h
    let volume = 0.0
    volume = this.calcularArea() * this.altura
    return volume
  }
}
 module.exports = Cilindro
