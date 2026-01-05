const productModel= require('../Models/productModel');

//get products API - /api/v1/product

exports.getProducts=async(req,res,next)=>{
  const query = req.query.keyword?{name:{
    $regex: req.query.keyword,
    $options:"i"
  }}:{}
  const products = await productModel.find(query);
  res.json({
    success:true,
    products
  })

  res.json({
    success:true,
    products
  })
}

//get single product API - /api/v1/products/:id


exports.getSingleProduct=async(req,res,next)=>{


  try{
    const product = await productModel.findById(req.params.id);
    res.json({
    success:true,
    product
  })

  }catch(error){
    res.status(404).json({success:false, message:error.message})
  }

}