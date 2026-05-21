import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 outline-none cursor-pointer disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        default:
          "bg-blue-600 text-white hover:bg-blue-700 shadow-md",

        outline:
          "border border-white text-white bg-transparent hover:bg-white hover:text-black",

        secondary:
          "bg-gray-200 text-black hover:bg-gray-300",

        ghost:
          "text-white hover:bg-white/10",

        destructive:
          "bg-red-500 text-white hover:bg-red-600",

        link:
          "text-blue-400 underline-offset-4 hover:underline bg-transparent",
      },

      size: {
        default: "h-10 px-5 text-sm",
        xs: "h-7 px-2 text-xs",
        sm: "h-8 px-3 text-sm",
        lg: "h-12 px-6 text-lg",
        icon: "h-10 w-10",
        xl:"h-16 px-10 text-2xl",
        xxl:"h-20 px-14 text-3xl"

      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  children,
  ...props
}) {
  return (
    <ButtonPrimitive
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </ButtonPrimitive>
  );
}

export { Button, buttonVariants };