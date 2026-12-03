import { Link } from "react-router-dom";

export default function LeafButton({
  children,
  to,
  variant = "primary",
  type = "button",
  onClick,
  disabled = false,
  className = ""
}) {
  const styles = `hill-leaf-button ${
    variant === "outline"
      ? "hill-leaf-outline"
      : "hill-leaf-primary"
  } ${className}`;

  if (to && !disabled) {
    return (
      <Link to={to} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={styles}
    >
      {children}
    </button>
  );
}