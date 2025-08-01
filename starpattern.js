const readline=require('readline').createInterface({
    input:process.stdin,
    output:process.stdout,
});
readline.question("ENTER THE NUMBER OF ROWS TO BE PRINTED : ",(n)=>{
    for(var i=1;i<=n;i++)
    {
        let ptrn=" ";
        for(var j=1;j<=i;j++)
        {
            ptrn+="* ";
        }
        console.log(ptrn);
    }
});