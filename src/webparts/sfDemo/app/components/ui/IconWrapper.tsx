import * as React from "react"
import { cn } from "@/lib/utils"
import { type LucideIcon } from "lucide-react"

interface IconWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
    icon: LucideIcon
    size?: "sm" | "md" | "lg"
    variant?: "default" | "primary" | "orange" | "green" | "purple"
}

const IconWrapper = ({
    icon: Icon,
    size = "md",
    variant = "default",
    className,
    ...props
}: IconWrapperProps) => {

    const sizeClasses = {
        sm: "h-8 w-8",
        md: "h-12 w-12",
        lg: "h-16 w-16"
    }

    const iconSizes = {
        sm: 16,
        md: 24,
        lg: 32
    }

    const variantClasses = {
        default: "bg-gray-100 text-gray-600",
        primary: "bg-blue-50 text-blue-600",
        orange: "bg-orange-50 text-orange-600",
        green: "bg-green-50 text-green-600",
        purple: "bg-purple-50 text-purple-600",
    }

    return (
        <div
            className={cn(
                "flex items-center justify-center rounded-xl transition-all",
                sizeClasses[size],
                variantClasses[variant],
                className
            )}
            {...props}
        >
            <Icon size={iconSizes[size]} />
        </div>
    )
}

export { IconWrapper }
