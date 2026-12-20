import Link from "next/link";
import type { ReactNode } from "react";
import { buttonIconStyles, buttonStyles, type ButtonSize, type ButtonVariant } from "./button-styles";
import { Icon, type IconName } from "./icons";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: IconName;
  iconPosition?: "right" | "left";
  showIcon?: boolean;
  "aria-label"?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "lime",
  size = "md",
  className,
  icon = "arrow-up-right",
  iconPosition = "right",
  showIcon = true,
  ...rest
}: ButtonLinkProps) {
  const isExternal = /^(https?:|mailto:|tel:)/.test(href);
  const classes = buttonStyles(variant, size, className);

  const content = (
    <>
      {showIcon && iconPosition === "left" && (
        <span className={buttonIconStyles(variant, size)} aria-hidden="true">
          <Icon name={icon} size={size === "lg" ? 20 : 17} />
        </span>
      )}
      <span className={iconPosition === "left" && showIcon ? "pr-2" : ""}>{children}</span>
      {showIcon && iconPosition === "right" && (
        <span className={buttonIconStyles(variant, size)} aria-hidden="true">
          <Icon name={icon} size={size === "lg" ? 20 : 17} />
        </span>
      )}
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        {...rest}
      >
        {content}
      </a>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}
