import { FaTimes, FaStar } from "react-icons/fa";

function ProductModal({ product, onClose }) {

  if (!product) return null;


  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={onClose}
    >


      <div
        className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl relative"
        onClick={(e)=>e.stopPropagation()}
      >


       

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-red-500"
        >
          <FaTimes size={20}/>
        </button>



    

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover rounded-xl"
        />



 

        <h2 className="text-2xl font-bold text-gray-900 mt-5">
          {product.name}
        </h2>


        <p className="text-gray-500 mt-2">
          Category: {product.category}
        </p>


        <p className="text-blue-600 text-xl font-bold mt-3">
          ₹{product.price}
        </p>



        <div className="flex items-center gap-2 mt-3">

          <FaStar className="text-yellow-400"/>

          <span>
            {product.rating}
          </span>

        </div>



        <p className="text-gray-600 mt-4 leading-7">
          {product.description}
        </p>


      </div>


    </div>
  );
}


export default ProductModal;