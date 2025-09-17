let products = [
  { sku: "SKU-1001", name: "Nichirin Sword keychain", category: "accessory", price: 15.99, inventory: 8 },
  { sku: "SKU-1002", name: "Kokushibou hoodie",           category: "apparel",     price: 49.99, inventory: 5 },
  { sku: "SKU-1003", name: "Rice 5lb",        category: "groceries",   price: 6.49,  inventory: 12 },
  { sku: "SKU-1004", name: "Obito mask",category: "protective apparel",  price: 34.99, inventory: 4 },
  { sku: "SKU-1005", name: "Notebook",        category: "stationery",  price: 2.50,  inventory: 10 }
];

for(let product in products) {
    let discount

    switch (product.category) {
        case "accessory":
        case "groceries":            
        rate = 0.1; break;        
      case "apparel":              
        rate = 0.15; break;      
      case "protective apparel":   
        rate = 0.12; break;        
      case "stationery":          
        rate = 0.05; break;        
      default:
        rate = 0; break;           
    }
    let promoPrice = product.price * (1-discount);
    product.promoPrice = promoPrice.toFixed(2);
}

console.log(products)

let customers = [
  {
    id: 1,
    customerType: "regular",  
    couponCode: "SAVE10",
    taxRate: 0.085,      
    cart: [
      { sku: "SKU-1001", qty: 2 }, 
      { sku: "SKU-1004", qty: 1 }  
    ]
  },
  {
    id: 2,
    customerType: "student",  
    couponCode: "FREESHIP",
    taxRate: 0.085,     
    cart: [
      { sku: "SKU-1002", qty: 1 },
      { sku: "SKU-1003", qty: 3 }  
    ]
  },
  {
    id: 3,
    customerType: "senior",    
    couponCode: "",
    taxRate: 0.085, 
    cart: [
      { sku: "SKU-1005", qty: 4 },
      { sku: "SKU-1004", qty: 5 }  
    ]
  }
];

console.log(customers)