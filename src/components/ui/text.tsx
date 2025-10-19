import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textVariants = cva("", {
  variants: {
    variant: {
      title:
        "scroll-m-20 text-2xl lg:text-4xl font-extrabold tracking-tight text-balance",
      subtitle: "text-lg md:text-xl lg:text-2xl text-muted-foreground",
      muted: "text-sm lg:text-base text-muted-foreground",
      small: "text-xs lg:text-sm",
      default: "text-sm lg:text-base leading-7 [&:not(:first-child)]:mt-6",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

type Props = React.ComponentProps<"p"> &
  VariantProps<typeof textVariants> & {
    asChild?: boolean;
  };

function Text({ children, className, variant, asChild }: Props) {
  const Comp = asChild ? Slot : "p";
  return (
    <Comp className={cn(textVariants({ variant }), className)}>{children}</Comp>
  );
}

export default Text;
