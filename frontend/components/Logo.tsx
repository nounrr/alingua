
import React from 'react';
import '../styles/logo.css';
interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <div className={className}>
      {/* Use the logo.png from public/ so it's served at /logo.png */}
  <img src="/logo.png" alt="Alingua Academy" className={`logoImage`} />
    </div>
  );
};

export default Logo;
