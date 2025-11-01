const characters = [
  "a","b","c","d","e","f","g","h","i","j","k","l","m",
  "n","o","p","q","r","s","t","u","v","w","x","y","z",
  "A","B","C","D","E","F","G","H","I","J","K","L","M",
  "N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
  "0","1","2","3","4","5","6","7","8","9",
  "!","@","#","$","%","^","&","*","(",")",
  "_","+","-","=","{","}","[","]","|",":",
  ";","<",">","?","/","~"
];

function Passwordgenrator(){
    let password = ""
        for (let i = 0; i < 15; i++){
        
        let indexRandom = Math.floor(Math.random() * characters.length)
        password += characters[indexRandom]

        
        
    }
    return password;
    
}

function genratePassword(){
    const password1 = Passwordgenrator();
    const password2 = Passwordgenrator();
    document.getElementById("password1").textContent = password1
    document.getElementById("password2").textContent = password2
}



