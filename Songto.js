function SubmitEvent(){
    let input =Number(document.getElementById("input").value);
    let counter = 0
    let check =2
    let isprime;
    let result=[]
    while(counter<input){
        isprime=true;
        for(let i =2;i<=Math.sqrt(check);i++){
            if(check%i===0){
                isprime=false;
                break;
            }
        }
        if(isprime){
            counter++
            result.push(check)

        }
        check++
    }
    document.getElementById("result").innerHTML=result.join(" ");

}