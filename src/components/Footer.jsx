import { FaFacebook, FaGithub, FaLinkedin } from 'react-icons/fa6'
import { GiMeal } from 'react-icons/gi'
import { Link } from 'react-router'

const Footer = () => {
  return (
    <>
      <footer className="bg-gradient-to-br from-[var(--color-base-100)] via-[var(--color-base-200)] to-[var(--color-neutral)] dark:from-[var(--color-base-300)] dark:via-[var(--color-base-100)] dark:to-[var(--color-neutral)] text-[var(--color-base-content)] border-t border-[var(--color-base-300)]">
        <div className="footer sm:footer-horizontal max-w-7xl mx-auto p-10">
          <aside>
            <div><GiMeal size={70} /></div>
            <p className="font-fondamento font-bold text-xl mt-2">Recipea Food Ltd.</p>
            <p className="font-roboto text-base -mt-1 italic">A recipe museum for all people</p>
          </aside>
          <nav className="flex flex-col justify-center gap-6">
            <div className="mt-2">
              <p className="font-roboto text-base italic font-medium">Phone: +8801512345678</p>
              <p className="font-roboto text-base italic font-medium">Contact: support@recipea.com</p>
            </div>
            <div>
              <h6 className="footer-title">Social</h6>
              <div className="grid grid-flow-col gap-4">
                <Link to="https://www.facebook.com/dhurjoy.dev/" target="_blank">
                  <FaFacebook size={28} className="icon_hover" />
                </Link>
                <Link to="https://github.com/dhurjoy-paul" target="_blank">
                  <FaGithub size={28} className="icon_hover" />
                </Link>
                <Link to="https://www.linkedin.com/" target="_blank">
                  <FaLinkedin size={28} className="icon_hover" />
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </footer>

      <div className="footer sm:footer-horizontal footer-center bg-base-200 text-base-content p-4">
        <aside>
          <p className='font-roboto-mono font-semibold'>Copyright © {new Date().getFullYear()} - All right reserved by Recipea Food Ltd.</p>
        </aside>
      </div>
    </>
  )
}

export default Footer