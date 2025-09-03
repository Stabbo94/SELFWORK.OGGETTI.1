// Crea un oggetto persona con le seguenti caratteristiche: nome - cognome, età, un metodo che permetta di salutare

let persona = {
'nome' : 'Alberto',
'cognome' : 'Staboli',
'età' : 30,

saluta: function (){
    console.log(`Ciao! Piacere, ti saluto mi chiamo ${this.nome} ${this.cognome} e ho ${this.età} anni.`);
    
}

};

persona.saluta();
















