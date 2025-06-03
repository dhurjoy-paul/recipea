import { FiSend } from "react-icons/fi";
import { motion } from "framer-motion";
import { toast } from 'react-toastify'

export default function Newsletter() {
  const notifySuccess = () => toast.success(<ToastSuccess />);
  const ToastSuccess = () => (
    <span className='text-lg text-green-600 font-semibold font-poppins'>Subscription successful</span>
  );

  return (
    <motion.section
      className="px-4 py-10 sm:px-6 lg:px-16 text-black"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="bg-secondary rounded-2xl border-8 border-dotted border-black px-6 py-16 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Don't miss delicious food anymore
          </h2>
          <p className="text-base sm:text-lg mb-6">
            Get every new recipe any time
          </p>
          <form className="flex flex-col sm:flex-row items-center gap-4 max-w-xl mx-auto"
            onSubmit={(e) => {
              e.preventDefault();
              const email = e.target.email.value.trim();
              if (email) {
                console.log("Subscribed:", email);
                notifySuccess();
              }
            }}>
            <input name="email" type="email" required
              placeholder="Enter your email address …"
              className="input input-bordered w-full py-6 rounded-full pl-6 sm:flex-1 bg-white text-black"
            />
            <button type="submit" className="btn btn-primary w-full sm:w-auto flex items-center gap-2">
              Subscribe <FiSend className="text-lg" />
            </button>
          </form>
          <p className="text-sm mt-4">
            Don't worry, We don't spam.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
