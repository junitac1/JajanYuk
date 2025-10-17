import React from "react";
import logo from "./../pages/user/assets/logo2.png";

interface LogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {}

export default function AppLogoIcon({ className, style, ...props }: LogoProps) {
  return (
    <div className="w-full flex items-center justify-center">
      <img
        // src={logo}
        // alt="Jajan Yuk Logo"
        // cek ukuran asli gambar di console (debug)
        onLoad={(e) =>
          console.log("logo natural size:", e.currentTarget.naturalWidth, "x", e.currentTarget.naturalHeight)
        }
        // gabungkan className dari parent dengan class default
        className={`${className ?? ""} h-30 mb-10 w-auto object-contain flex-shrink-0 max-w-none`}
        style={{ ...(style ?? {}) }}
        {...props}
      />
    </div>
  );
}
