const readline=require('readline').createInterface({
    input:process.stdin,
    output:process.stdout,
});
readline.question("which multiplication table is needed : ",(n)=>{
    for(let i=1;i<=10;i++)
    {
        console.log(`${i} * ${n} = ${n*i}`);
    }
});