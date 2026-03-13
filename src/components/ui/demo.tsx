import { ServiceCard } from "@/components/ui/service-card";

const Demo = () => {
    const services = [
        {
            title: "Gamification Marketing",
            href: "/services/gamification",
            imgSrc: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=320&auto=format&fit=crop",
            imgAlt: "Bowling pins and ball illustration",
            variant: "red",
        },
        {
            title: "Graphic Design",
            href: "/services/design",
            imgSrc: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=320&auto=format&fit=crop",
            imgAlt: "Paint bucket illustration",
            variant: "default",
        },
        {
            title: "Analytics and Tracking",
            href: "/services/analytics",
            imgSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=320&auto=format&fit=crop",
            imgAlt: "Megaphone illustration",
            variant: "gray",
        },
        {
            title: "Content Creation",
            href: "/services/content",
            imgSrc: "https://images.unsplash.com/photo-1455390582262-044cdead27d8?q=80&w=320&auto=format&fit=crop",
            imgAlt: "Notebook and pen illustration",
            variant: "blue",
        },
    ];

    return (
        <div className="w-full max-w-5xl mx-auto p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {services.map((service) => (
                    <ServiceCard
                        key={service.title}
                        title={service.title}
                        href={service.href}
                        imgSrc={service.imgSrc}
                        imgAlt={service.imgAlt}
                        variant={service.variant as "red" | "default" | "gray" | "blue"}
                        className="min-h-[180px]"
                    />
                ))}
            </div>
        </div>
    );
};

export default Demo;
