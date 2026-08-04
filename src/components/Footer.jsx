import {
  FaDumbbell,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";


function Footer() {

  return (

    <footer
      id="contact"
      className="bg-gray-900 text-white mt-16"
    >

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">


        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">


        

          <div>

            <div className="flex items-center gap-3 mb-4">

              <FaDumbbell className="text-3xl text-blue-500"/>

              <h2 className="text-2xl font-bold">
                Athletica
              </h2>

            </div>


            <p className="text-gray-400 leading-7">

              Your trusted destination for premium sports gear,
              fitness equipment, and athletic accessories.
              Train harder and perform better with Athletica.

            </p>

          </div>




        

          <div>

            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>


            <ul className="space-y-3 text-gray-400">

              <li>
                <a
                  href="#"
                  className="hover:text-blue-500 transition"
                >
                  Home
                </a>
              </li>


              <li>
                <a
                  href="#products"
                  className="hover:text-blue-500 transition"
                >
                  Products
                </a>
              </li>


              <li>
                <a
                  href="#"
                  className="hover:text-blue-500 transition"
                >
                  Categories
                </a>
              </li>


              <li>
                <a
                  href="#contact"
                  className="hover:text-blue-500 transition"
                >
                  Contact
                </a>
              </li>


            </ul>

          </div>





        

          <div>

            <h3 className="text-xl font-semibold mb-4">
              Follow Us
            </h3>


            <div className="flex gap-5">


              <a
                href="#"
                className="text-2xl text-gray-400 hover:text-blue-500 transition"
              >
                <FaFacebook/>
              </a>



              <a
                href="#"
                className="text-2xl text-gray-400 hover:text-pink-500 transition"
              >
                <FaInstagram/>
              </a>



              <a
                href="#"
                className="text-2xl text-gray-400 hover:text-blue-400 transition"
              >
                <FaTwitter/>
              </a>



              <a
                href="#"
                className="text-2xl text-gray-400 hover:text-blue-600 transition"
              >
                <FaLinkedin/>
              </a>


            </div>


          </div>


        </div>



       

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">

          © {new Date().getFullYear()} Athletica. All rights reserved.

        </div>


      </div>


    </footer>

  );

}


export default Footer;