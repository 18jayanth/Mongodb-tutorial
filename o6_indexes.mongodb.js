use('ecommerce')
db.sales.find()
//to search all the indexes
db.sales.getIndexes()

// we can create a new index with product
//using which we can search faster
db.sales.createIndex({product:1})
db.sales.getIndexes()

//indexing makes read operation faster but write operation slower
//because we need to update it