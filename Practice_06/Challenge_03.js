function challenge3(arr){
    let count = arr.length;
    let sum = 0;
    for(let i = 0; i<count ; i++){
        sum += arr[i];
    }
    return sum/count;
}
console.log(challenge3([1,2,3,4,5]));