// Global type declaration for the @lottiefiles/dotlottie-wc web component.
// This prevents TypeScript JSX errors when using <dotlottie-wc> in TSX files.
declare namespace JSX {
    interface IntrinsicElements {
        'dotlottie-wc': React.DetailedHTMLProps<
            React.HTMLAttributes<HTMLElement> & {
                src?: string;
                autoplay?: boolean | string;
                loop?: boolean | string;
                speed?: number;
                mode?: string;
            },
            HTMLElement
        >;
    }
}
