use('ecommerce')
//first one is seclector second one we need to update
db.products.updateOne(
{ name: "Wireless Mouse" },
{ $set: { price: 900 } })

//for all elctronics ,
//increase stock by 10
db.products.updateMany(
{ category: "Electronics" },
{ $inc: { stock: 10 } })

//add new to tags array
//in the name wirelessmouse
db.products.updateOne(
{ name: "Wireless Mouse" },
{ $push: { tags: "new" } })