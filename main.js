function calculate(){
    let height=document.getElementById("hi").value
    let weight=document.getElementById("we").value

    height=height/100
    let sum=weight/(height*height)

    let  name=""
    if(sum<18.5){
        name="under weight"
    }else if(sum<=24.9){
        name="normal weight"
        
    }else if(sum<29.9){
        name="over weight"
    }else{
        name="start a diet (or) other  "
    }

    document.getElementById("result").innerHTML="result : "+(name)           
}