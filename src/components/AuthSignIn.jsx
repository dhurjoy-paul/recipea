import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { FcGoogle } from 'react-icons/fc';
import { useLocation, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import Button2 from '../components/ui/Button2';
import { auth } from '../firebase/firebase.init';

function AuthSignIn() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';
  const googleProvider = new GoogleAuthProvider();

  const notifySuccess = () => toast.success(<ToastSuccess />);
  const notifyFailed = (error) => toast.error(<ToastFailed error={error} />);
  const ToastSuccess = () => (
    <span className='text-lg text-green-600 font-semibold font-poppins'>Login successful</span>
  );
  const ToastFailed = ({ error }) => (
    <div className='font-semibold font-poppins'>
      <div className='flex gap-3 mb-1'>
        <span className='text-lg text-red-600 font-semibold font-poppins'>Login failed</span>
      </div>
      <p>{error}</p>
    </div>
  );

  const handleGoogleSignIn = () => {
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        notifySuccess();
        navigate(location.state ? location.state : '/');
      }).catch((error) => {
        notifyFailed(error.message);
      });
  };

  return (
    <>
      <div className="card w-full">
        <div className='flex flex-col gap-4 justify-between mb-6'>
          <Button2 onClick={handleGoogleSignIn} label='Sign in with Google' bg={true} icon={<FcGoogle size={22} />} />
        </div>
      </div>
    </>
  )
}

export default AuthSignIn
