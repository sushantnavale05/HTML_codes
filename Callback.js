function first(){ 
    
    document.write("first");

}

function second(){

document.write("third");

}

function third(callback) {

document.write("second");

callback()

}

first();

third (second);