'use client';

import React from 'react';
import { motion, useInView } from 'motion/react';
import { cn } from '@/lib/utils';

export const TimelineContent = ({
    as = 'div',
    children,
    animationNum,
    timelineRef,
    customVariants,
    className,
    ...props
}: any) => {
    const Component = motion[as as keyof typeof motion] as any;
    const isInView = useInView(timelineRef, { once: true, margin: '-10%' });

    return (
        <Component
            custom={animationNum}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={customVariants}
            className={cn(className)}
            {...props}
        >
            {children}
        </Component>
    );
};
