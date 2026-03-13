import React from 'react';
import { LazyImage } from './lazy-image';

const blogs = [
    {
        title: 'Design Systems That Scale',
        slug: '#',
        description:
            'Learn how to build and maintain scalable design systems that empower teams to move faster while staying consistent.',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=640&h=360',
        createdAt: '2025-08-25',
        author: 'Ava Mitchell',
        role: 'Lead UI/UX Designer',
        readTime: '7 min read',
    },
    {
        title: 'The Psychology of Color in UI',
        slug: '#',
        description:
            'Explore how different colors influence user perception, emotion, and conversion in digital product design.',
        image: 'https://images.unsplash.com/photo-1490818387583-1baba5e638ce?auto=format&fit=crop&q=80&w=640&h=360',
        createdAt: '2025-07-14',
        author: 'Liam Carter',
        role: 'Behavioral Researcher',
        readTime: '5 min read',
    },
    {
        title: 'Microinteractions That Delight',
        slug: '#',
        description:
            'Discover how subtle animations and interactions can enhance usability and bring joy to your users.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=640&h=360',
        createdAt: '2025-06-30',
        author: 'Sophia Kim',
        role: 'Motion Designer',
        readTime: '6 min read',
    },
    {
        title: 'Accessibility Beyond Compliance',
        slug: '#',
        description:
            'Practical steps to make your UI accessible, not just legally compliant, but genuinely inclusive for everyone.',
        image: 'https://images.unsplash.com/photo-1510070009289-b5fcc978d3dc?auto=format&fit=crop&q=80&w=640&h=360',
        createdAt: '2025-06-18',
        author: 'Ethan Rodriguez',
        role: 'A11y Advocate',
        readTime: '8 min read',
    },
    {
        title: 'Dark Mode Done Right',
        slug: '#',
        description:
            'Tips and tricks to design beautiful and functional dark mode experiences that users will love.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=640&h=360',
        createdAt: '2025-05-20',
        author: 'Maya Chen',
        role: 'Product Designer',
        readTime: '4 min read',
    },
    {
        title: 'Typography That Speaks',
        slug: '#',
        description:
            'How to select and pair typefaces that enhance readability, hierarchy, and brand personality.',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=640&h=360',
        createdAt: '2025-05-02',
        author: 'Noah Patel',
        role: 'Typographer',
        readTime: '9 min read',
    }
];

interface BlogSectionProps {
    onBlogClick?: (blogData: any) => void;
}

export function BlogSection({ onBlogClick }: BlogSectionProps) {
    return (
        <div className="mx-auto w-full max-w-7xl grow">
            <div
                aria-hidden
                className="absolute inset-0 isolate contain-strict -z-10 opacity-60 pointer-events-none"
            >
                <div className="-rotate-45 bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,--theme(--color-foreground/.06)_0,hsla(0,0%,55%,.02)_50%,--theme(--color-foreground/.01)_80%)] absolute top-0 left-0 h-[320px] w-[140px] -translate-y-[87.5px] rounded-full" />
                <div className="-rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,--theme(--color-foreground/.04)_0,--theme(--color-foreground/.01)_80%,transparent_100%)] absolute top-0 left-0 h-[320px] w-[60px] translate-x-[5%] -translate-y-[50%] rounded-full" />
                <div className="-rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,--theme(--color-foreground/.04)_0,--theme(--color-foreground/.01)_80%,transparent_100%)] absolute top-0 left-0 h-[320px] w-[60px] -translate-y-[87.5px] rounded-full" />
            </div>

            <div className="absolute inset-x-0 h-px w-full border-b border-dashed border-slate-200 dark:border-slate-800" />

            <div className="grid p-4 sm:p-6 md:grid-cols-2 lg:grid-cols-3 z-10 gap-6">
                {blogs.map((blog) => (
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            if (onBlogClick) {
                                onBlogClick({
                                    title: blog.title,
                                    author: blog.author,
                                    role: blog.role,
                                    content: [
                                        blog.description,
                                        "This is where the extended content of the article would go seamlessly cascading into the beautiful vertical reveal animation to wow your readers and drive maximum engagement and reading time."
                                    ],
                                    image: blog.image
                                });
                            }
                        }}
                        key={blog.title}
                        className="group text-left hover:bg-slate-50 dark:hover:bg-white/5 active:bg-slate-100 dark:active:bg-white/10 flex flex-col gap-3 rounded-[1.5rem] p-3 duration-300 border border-transparent hover:border-slate-200 dark:hover:border-white/10"
                    >
                        <LazyImage
                            src={blog.image}
                            fallback="https://placehold.co/640x360?text=Image+Loading..."
                            inView={true}
                            alt={blog.title}
                            ratio={16 / 9}
                            className="transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="space-y-3 px-1 pb-2 mt-2">
                            <div className="text-slate-500 dark:text-slate-400 flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                                <p>{blog.author}</p>
                                <div className="bg-slate-300 dark:bg-slate-700 w-1 h-1 rounded-full" />
                                <p>{blog.createdAt}</p>
                                <div className="bg-slate-300 dark:bg-slate-700 w-1 h-1 rounded-full" />
                                <p className="text-blue-500">{blog.readTime}</p>
                            </div>
                            <h2 className="line-clamp-2 text-xl leading-snug font-black tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                {blog.title}
                            </h2>
                            <p className="text-slate-500 dark:text-slate-400 line-clamp-3 text-sm leading-relaxed font-medium">
                                {blog.description}
                            </p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
