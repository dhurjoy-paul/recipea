import { sendPasswordResetEmail } from 'firebase/auth'
import { useContext, useRef, useState } from 'react'
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai'
import { MdLogin } from 'react-icons/md'
import { Link, useLocation, useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import AuthSignIn from '../components/AuthSignIn'
import Button2 from '../components/ui/Button2'
import Email from '../components/ui/Email'
import { AuthContext } from '../contexts/AuthContext'
import { auth } from '../firebase/firebase.init'
import { FaHome } from "react-icons/fa";

const Login = () => {
  const { signInUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  // toggle eye icon
  const [showPassword, setShowPassword] = useState(false);

  // message system
  const [successMsg, setSuccessMsg] = useState(false);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const emailRef = useRef();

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

  const handleLogin = e => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    setSuccessMsg(false);
    setError(false);
    setErrorMsg('');

    signInUser(email, password)
      .then((userCredential) => {
        const signInInfo = { email, lastSignInTime: userCredential.user?.metadata?.lastSignInTime }

        // saving user info on MongoDB
        fetch('https://ph-assignment-10-server-nu.vercel.app/users', {
          method: 'PATCH',
          headers: {
            'content-type': 'application/json'
          },
          body: JSON.stringify(signInInfo)
        })
          .then(res => res.json())
          .then(data => { console.log('Login Successful') })

        notifySuccess();
        navigate(location.state ? location.state : '/');
      })
      .catch((error) => {
        const errorMessage = error.message;
        setError(true);
        setErrorMsg(errorMessage);
        notifyFailed(errorMessage);
        console.log(error);
      });
  }

  const handleForgotPwd = () => {
    const email = emailRef.current.value
    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert('Reset link is sent to email address');
      })
      .catch((error) => {
        console.log(error);
        alert("Reset link can't send")
      })
  }

  return (
    <div className='w-[440px] h-screen mx-auto flex flex-col gap-6 justify-center items-center'>
      <div className="shadow-lg w-[440px] bg-base-200 rounded-2xl border border-dashed">
        <h4 className='text-2xl font-medium text-center pt-6 pb-2'>Log In</h4>
        <div className="card-body">
          <form onSubmit={handleLogin} className='text-lg'>
            <Email ref={emailRef} />
            <>
              <label style={{ backgroundColor: "var(--color-input)" }} className="input validator text-lg w-full h-12 rounded-lg mt-5">
                <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor" >
                    <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" ></path> <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
                  </g>
                </svg>

                <input type={showPassword ? 'text' : 'password'} name='password' minLength="6" placeholder="Enter your password ..." aria-label="Password" required />

                <button type='button' className="cursor-pointer text-[#848f95]"
                  onClick={() => setShowPassword(vis => !vis)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword} >
                  {showPassword ? (<AiOutlineEyeInvisible size={24} />) :
                    (<AiOutlineEye size={24} />)}
                </button>
              </label>
            </>

            {/* forgot password */}
            <div className="mb-6">
              <Link onClick={handleForgotPwd} className="link link-hover text-sm hover:text-primary">Forgot Password?</Link>
            </div>

            {/* submit button */}
            <div className='flex flex-col'>
              <Button2 label='Login' icon={<MdLogin size={22} type='submit' />} />
            </div>
            <p className='text-base mt-2'>Don't have any account? <Link
              to='/auth/register' className='text-primary underline hover:text-red-400'>Register</Link></p>
          </form>
        </div>
        {successMsg && <p className='text-center text-success font-medium px-6 pb-6'>Hooray!!! You are logged in</p>}
        {error && <p className='text-center font-medium text-error px-6 pb-6'>{errorMsg}</p>}
      </div>
      <AuthSignIn />
      <Button2 label={`Back to Home`} to='/' icon={<FaHome />} />
    </div>
  )
}

export default Login