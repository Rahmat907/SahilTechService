const Contact = () => {
  return (
    <section  
      id="contact"
      className="py-20 bg-white px-6"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

       
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Contact Us
          </h2>
          <p className="text-gray-600 mb-6">
            Need reliable material handling services?  
            Fill out the form and our team will get back to you shortly.
          </p>

          <div className="space-y-2 text-gray-700">
            <p><strong>   GSTIN:</strong> 06JYYPS7120E1ZS</p>
            <p><strong>   TRADE NAME:</strong> M/S SAHIL TECH.</p>
            <p><strong>📍 Location:</strong> KILLA NO. 62/10,DHARAM COLONY,PALAM VIHAR EXTN. GURUGRAM,PALAM VIHAR,GURGAON,HARYANA,122001</p>
            <p><strong>📞 Phone:</strong> +91 90156 26577</p>
            <p><strong>📧 Email:</strong> Sahiltech.02@gmail.com</p>
          </div>
        </div>

       
        <form className="bg-gray-100 p-8 rounded shadow space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Name
            </label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-black py-3 font-semibold rounded hover:bg-green-400 transition"
          >
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
};

export default Contact;
