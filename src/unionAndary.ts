// Union 

let subs : number | string = '1M'

let apiRequestStatus : 'pending' | 'success' | 'error' = 'pending'

apiRequestStatus = 'error'

console.log(apiRequestStatus)

let airLineSeat : 'aisle' | 'window' | 'middle' = 'aisle'
console.log(airLineSeat)

const orders = ['11','12','13','14']

let currentOrder ; // type : any 

// solution : let currentOrder : string | undefined

for (let order of orders){
    if(order === '28'){
        currentOrder = orders
        break
    }
}

// any : we can add any dataype now 
currentOrder = 29
console.log(currentOrder) // string | undefined