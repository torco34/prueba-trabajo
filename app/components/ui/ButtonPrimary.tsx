import React, { ReactNode } from "react";

interface ButtonPrimaryProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  icon?: ReactNode; // Icono opcional
  iconPosition?: "left" | "right"; // Posición del icono
  bgColor?: string; // Color de fondo
  textColor?: string; // Color del texto
}

const ButtonPrimary: React.FC<ButtonPrimaryProps> = ({
  children,
  onClick,
  className = "",
  icon,
}) => {
  return (
    <button
      onClick={onClick}
      className={`bg-vino text-white text-lg md:text-2xl px-8 py-5 w-full rounded-full flex items-center justify-center gap-3 shadow-2xl ${className}`}
    >
      {children}
      {icon && <span className="flex items-center">{icon}</span>}
    </button>
  );
};

export default ButtonPrimary;
