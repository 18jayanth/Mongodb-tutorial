use('ecommerce')
//to delete name =alice in contact collection
//db.contacts.deleteOne({ name: "Alice" })

//delete all orders with status delivered
db.orders.deleteMany({ status: "Delivered" })