interface ButtonProps {
  textContent: string;
  type: "submit" | "button" | "reset";
  handlerBtn?: () => void;
  className?: string;
  disabled?: boolean;
}

export default function Button({
  type,
  textContent,
  handlerBtn,
  className,
  disabled,
}: ButtonProps) {
  return (
    <button
      className={className}
      type={type}
      onClick={handlerBtn}
      disabled={disabled}
    >
      {textContent}
    </button>
  );
}
