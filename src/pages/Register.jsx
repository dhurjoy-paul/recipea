import { updateProfile } from 'firebase/auth'
import { use, useState } from 'react'
import { FaLink, FaRegPenToSquare } from 'react-icons/fa6'
import { LuMail, LuNotebookPen } from 'react-icons/lu'
import { Link, useLocation, useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import AutoPwd from '../components/ui/AutoPwd'
import Button2 from '../components/ui/Button2'
import InputField from '../components/ui/InputField'
import { AuthContext } from '../contexts/AuthContext'
import { auth } from '../firebase/firebase.init'
import validate from '../utils/validate'
import AuthSignIn from '../components/AuthSignIn'
import { FaHome } from "react-icons/fa";

const SignUp = () => {
  const { createUser, setUser } = use(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  // state management
  const [pwd, setPwd] = useState('');
  const [errors, setErrors] = useState([]);
  const [successMsg, setSuccessMsg] = useState(false);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // toast notifications
  const notifySuccess = () => toast.success(<ToastSuccess />);
  const notifyFailed = (error) => toast.error(<ToastFailed error={error} />);
  const notifyInvalid = () => toast.error(<ToastInvalid />);

  const ToastSuccess = () => (
    <span className='text-lg text-green-600 font-semibold font-poppins'>Registration successful</span>
  );
  const ToastFailed = ({ error }) => (
    <div className='font-semibold font-poppins'>
      <div className='flex gap-3 mb-1'>
        <span className='text-lg text-red-600 font-semibold font-poppins'>Registration failed</span>
      </div>
      <p>{error}</p>
    </div>
  );
  const ToastInvalid = () => (
    <div className='font-semibold font-poppins'>
      <div className='flex gap-3 mb-1'>
        <span className='text-lg text-red-600 font-semibold font-poppins'>Registration failed</span>
      </div>
      <p>Email already in use</p>
    </div>
  );

  const handlePassChange = (e) => {
    const value = e.target.value;
    setPwd(value);
    setErrors(validate(value));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const { password, ...userInfo } = Object.fromEntries(formData.entries());
    const { name, email, photo } = userInfo;

    setSuccessMsg(false);
    setError(false);
    setErrorMsg('');

    if (errors.length > 0 || pwd.length === 0) { return }

    createUser(email, password)
      .then((result) => {
        const uid = result.user.uid;
        const userProfile = {
          ...userInfo, uid,
          creationTime: result.user?.metadata?.creationTime,
          lastSignInTime: result.user?.metadata?.lastSignInTime,
        };

        // Save user to DB
        fetch('https://ph-assignment-10-server-nu.vercel.app/users', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(userProfile),
        })
          .then(res => res.json())
          .then(data => {
            if (data.insertedId) {
              const profile = { displayName: name, photoURL: photo };

              updateProfile(auth.currentUser, profile)
                .then(() => {
                  setUser({ ...auth.currentUser });
                  notifySuccess();
                  navigate(from);
                })
                .catch(err => {
                  console.error('Profile update error:', err);
                  notifySuccess();
                  navigate(from);
                });
            }
          });
      })
      .catch((error) => {
        const errorMessage = error.message;
        setError(true);
        setErrorMsg(errorMessage);

        console.log('Email-Password Register Error:', error);
        if (errorMessage === "Firebase: Error (auth/email-already-in-use).") {
          notifyInvalid();
        } else {
          notifyFailed(errorMessage);
        }
      });
  };

  return (
    <div className='w-[440px] h-screen mx-auto flex flex-col gap-6 justify-center items-center'>
      <div className="shadow-lg bg-base-200 rounded-2xl w-[440px] mx-auto border border-dashed">
        <h4 className='text-2xl font-medium text-center pt-6 pb-2'>Register yourself on our notebook</h4>
        <div className="card-body">
          <form onSubmit={handleRegister} className='text-lg space-y-4'>
            <InputField icon={<FaRegPenToSquare color='#848E94' />} name='name' placeholder='Enter your fullname ...' ariaLabel='fullname' hint='Enter your fullname' />
            <InputField icon={<FaLink color='#848E94' />} name='photo' placeholder='Enter your photo url ...' ariaLabel='photo url' hint='Enter your valid photo URL' />
            <InputField icon={<LuMail color='#848E94' />} name='email' placeholder='Enter your email address ...' ariaLabel='email address' hint='Enter valid email address' />
            <AutoPwd onChange={handlePassChange} value={pwd} errors={errors} pwd={pwd} />
            <div className='flex flex-col'>
              <Button2 label='Register' icon={<LuNotebookPen size={22} type='submit' />} />
            </div>
            <p className='text-base mt-2'>Already have an account? <Link to='/auth/login' className='text-primary underline hover:text-red-400'>Login</Link></p>
          </form>
        </div>
        {successMsg && <p className='text-center text-success font-medium px-6 pb-6'>Congrats!!! User created successfully.</p>}
        {error && <p className='text-center font-medium text-error px-6 pb-6'>{errorMsg}</p>}
      </div>
      <AuthSignIn />
      <Button2 label={`Back to Home`} to='/' icon={<FaHome />} />
    </div>
  );
};

export default SignUp;
