import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textVariants = cva("", {
  variants: {
    variant: {
      title: "scroll-m-20 text-4xl font-extrabold tracking-tight text-balance",
      subtitle: "text-xl text-muted-foreground",
      muted: "text-muted-foreground",
      small: "text-sm",
      default: "leading-7 [&:not(:first-child)]:mt-6",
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
