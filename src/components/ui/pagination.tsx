import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

const paginationVariants = cva("flex items-center justify-center", {
    variants: { variant: { default: "gap-1", compact: "gap-0.5" } },
    defaultVariants: { variant: "default" },
});

const paginationItemVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    {
        variants: {
            variant: {
                default: "rounded-lg h-9 w-9 text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring",
                outline: "rounded-lg h-9 w-9 border border-border text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring",
                ghost: "rounded-lg h-9 w-9 text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring",
            },
            size: { default: "h-9 w-9", sm: "h-8 w-8 text-xs", lg: "h-10 w-10" },
            state: {
                default: "",
                active: "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground focus-visible:ring-ring",
            },
        },
        defaultVariants: { variant: "default", size: "default", state: "default" },
    }
);

const paginationNavVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 rounded-lg px-3 text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring",
    {
        variants: { size: { default: "h-9", sm: "h-8 text-xs px-2", lg: "h-10 px-4" } },
        defaultVariants: { size: "default" },
    }
);

export interface PaginationProps
    extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof paginationVariants> { }

export interface PaginationItemProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof paginationItemVariants> {
    isActive?: boolean;
}

export interface PaginationNavProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof paginationNavVariants> { }

export interface PaginationEllipsisProps
    extends React.HTMLAttributes<HTMLSpanElement> { }

/* ── Plain functional components (no forwardRef) to avoid motion/react ref conflicts ── */

function Pagination({ className, variant, ...props }: PaginationProps) {
    return (
        <nav
            role="navigation"
            aria-label="pagination"
            className={cn(paginationVariants({ variant, className }))}
            {...props}
        />
    );
}
Pagination.displayName = "Pagination";

function PaginationItem({ className, variant, size, state, isActive, ...props }: PaginationItemProps) {
    return (
        <button
            className={cn(paginationItemVariants({ variant, size, state: isActive ? "active" : state, className }))}
            aria-current={isActive ? "page" : undefined}
            {...props}
        />
    );
}
PaginationItem.displayName = "PaginationItem";

function PaginationPrevious({ className, size, children, ...props }: PaginationNavProps) {
    return (
        <button className={cn(paginationNavVariants({ size, className }))} {...props}>
            <ChevronLeft className="h-4 w-4" />
            {children || "Previous"}
        </button>
    );
}
PaginationPrevious.displayName = "PaginationPrevious";

function PaginationNext({ className, size, children, ...props }: PaginationNavProps) {
    return (
        <button className={cn(paginationNavVariants({ size, className }))} {...props}>
            {children || "Next"}
            <ChevronRight className="h-4 w-4" />
        </button>
    );
}
PaginationNext.displayName = "PaginationNext";

function PaginationEllipsis({ className, ...props }: PaginationEllipsisProps) {
    return (
        <span
            className={cn("inline-flex items-center justify-center h-9 w-9 text-muted-foreground", className)}
            {...props}
        >
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only">More pages</span>
        </span>
    );
}
PaginationEllipsis.displayName = "PaginationEllipsis";

export {
    Pagination,
    PaginationItem,
    PaginationPrevious,
    PaginationNext,
    PaginationEllipsis,
    paginationVariants,
    paginationItemVariants,
    paginationNavVariants,
};
