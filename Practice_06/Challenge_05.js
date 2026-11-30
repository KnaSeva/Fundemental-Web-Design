function challenge5(text){
    if(!text || text.trim() === ""){
        return 0;
    }
    let count = 0;
    let inWord = false;
    for(let i = 0; i<text.length; i++){
        if(text[i] !== ' ' && text[i] !== '\n'){
            if(!inWord){
                count++;
                inWord = true;
            }
        }
        else{
            inWord = false;
        }
    }
    return count;
}
console.log(challenge5("hello world"));