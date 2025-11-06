use('ecommerce');
//to find all
//db.products.find()
//db.products.find().pretty()

//to find a partcular object
 db.products.find({'name':'Wireless Mouse'})

//greater than 1000 lesser than 5000
 db.products.find({ price: { $gte: 1000, $lte: 50000 } })

//either category electronics or stock less than 50
db.products.find({ $or: [{ category: "Electronics" }, { stock: { $lt: 50 } }] })

//show only name and price not id
db.products.find({}, { name: 1, price: 1, _id: 0 })

//price in descreasing order
//skip 1 and show only 2 records
db.products.find().sort({ price: -1 }).skip(1).limit(2)