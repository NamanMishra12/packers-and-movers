import hansaplast from "../assets/logos/Hansaplast.png";
import lifeline from "../assets/logos/Lifeline.png";
import toyoink from "../assets/logos/Toyoink.png";
import tupperware from "../assets/logos/Tupperware.png";
import nasr from "../assets/logos/Nasr.png";

const LogoStrip = () => {
  const logos = [hansaplast, lifeline, toyoink, tupperware, nasr];

  return (
    <div className="bg-gray-100 py-10 overflow-hidden">
      <div className="flex animate-scroll gap-20 w-max">
        {[...logos, ...logos].map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt="brand"
            className="h-14 object-contain"
          />
        ))}
      </div>
    </div>
  );
};

export default LogoStrip;