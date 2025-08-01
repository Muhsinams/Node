const readline=require('readline').createInterface({
    input:process.stdin,
    output:process.stdout,
});
class calculator
{
    add(a,b)
    {
        return parseFloat(a)+parseFloat(b);
    }
    sub(a,b)
    {
        return a-b;
    }
    mul(a,b)
    {
        return a*b;
    }
    div(a,b)
    {
        if(b==0)
            return "error";
        else
            return a/b;
    }
}
const calc=new calculator();
readline.question("ENTER THE FIRST NUMBER : ",(num1)=>{
    readline.question("ENTER THE SECOND NUMBER : ",(num2)=>{
        readline.question("ENTER THE OPERATOR [+,-,*,/] : ",(opr)=>{
            switch(opr)
            {
                case "+" :res=calc.add(num1,num2);
                            break;
                case "-" :res=calc.sub(num1,num2);
                            break;
                case "*" :res=calc.mul(num1,num2);
                            break;
                case "/" :res=calc.div(num1,num2);
                            break;
                default: res="invalid choice";
                
            }
            console.log(`RESULT : ${res}`);
        });    
    }); 
}); 