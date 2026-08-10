function getChai(kind:string | number){
    if (typeof kind ===  'string'){
        return `Making ${kind} chai...`
    }
    return `Ordered ${kind} chai..`
}

function serveChai(msg?:string){
  if(msg){
    return `Serving ${msg}`
  }

  return 'Serving default masala chai'
}

function orderChai (size:"small" | "medium" | 'large' | number){
    if(size === 'small'){
        return `small cutting chai`
    }
    else if (size === 'medium' || size === 'large'){
        return 'Big and medium chai'
    }
}

class KulhadChai{
    serve(){
        return `Serving Kulhad Chai`
    }
}

class Cutting {
    serve(){
        return `Serving Cutting chai`
    }

}

function serve(chai:KulhadChai | Cutting){
    if(chai instanceof KulhadChai){
        return chai.serve()
    }
}


type ChaiOrder = {
    type:string
    sugar: number
}

function isChaiOrder(obj:any):obj is ChaiOrder{
 
    return (
        typeof obj === "object" && 
        obj !== null && 
        typeof obj.type == 'string' && 
        typeof obj.type == 'number'
    )
}

function serveOrder(item:ChaiOrder | string){
    if(isChaiOrder(item)){
        return `Serving ${item.type} chai with ${item.sugar} sugar`
    }
    return `Serving custom chai ${item}`
}

type MasalaChai = {
    type:'masala';
    spiceLevel : number;
}
type GingerChai = {
    type:'ginger';
    amount : number;
}
type ElaichiChai = {
    type:'Elaichi';
    aroma : number;
}

type Chai = MasalaChai | GingerChai | ElaichiChai

function MakeChai(order :Chai){
    switch (order.type) {
        case "masala":
            return 'Masala Chai'
            break;
        case "Elaichi":
            return 'Elaichi Chai'
        
        case "ginger":
            return 'Ginger Chai'    
    
    }
}

function brew(order:MasalaChai | GingerChai){
    if("spiceLevel" in order ){
             //
    }
}

// Unknow me Abhi to pata nahi but output ka kuch ouput type hoga must hai 
function isStringArray(arr:unknown):arr is string[]{
// 
let array = ['hello','alok']
return array
}