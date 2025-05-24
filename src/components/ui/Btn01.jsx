import { Link } from "react-router";

const Btn01 = ({ text, to }) => {
  return (
    <Link to={to} className="relative inline-flex items-center justify-start px-6 py-[6px] overflow-hidden font-bold rounded-full group border-2" style={{ color: "var(--color-btn)", borderColor: "var(--color-btn)", }} >
      <span className="w-32 h-32 rotate-45 translate-x-12 -translate-y-2 absolute left-0 top-0 opacity-[3%]"
        style={{ backgroundColor: "var(--color-btn)" }} />
      <span className="absolute top-0 left-0 w-48 h-48 -mt-1 transition-all duration-500 ease-in-out rotate-45 -translate-x-56 -translate-y-24 group-hover:-translate-x-8"
        style={{ backgroundColor: "var(--color-btn)" }} />
      <span className="relative w-full text-left transition-colors duration-200 ease-in-out group-hover:text-inherit" >
        {text}
      </span>


      <style>
        {`
          .group:hover span.relative {
            color: var(--color-btn-text);
          }
        `}
      </style>
    </Link>
  );
};

export default Btn01;
