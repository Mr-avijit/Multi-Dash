import React from 'react';
import { cn } from '@/lib/utils';

export type CardNetwork = 'VISA' | 'MASTERCARD' | 'RUPAY';
export type CardType = 'credit' | 'debit';

interface FlippableCreditCardProps {
    cardholderName: string;
    cardNumber: string;
    expiryDate: string;
    cvv: string;
    network: CardNetwork;
    cardType: CardType;
    className?: string;
}

// ─── Network Logos ─────────────────────────────────────────────────────────────
function VisaLogo() {
    return (
        <svg viewBox="0 0 80 26" className="h-6 w-auto" fill="none">
            <text x="0" y="22" fontFamily="Arial Black, Arial" fontWeight="900" fontSize="26" fill="white" letterSpacing="-1">VISA</text>
        </svg>
    );
}

function MastercardLogo() {
    return (
        <svg viewBox="0 0 44 28" className="h-7 w-auto">
            <circle cx="16" cy="14" r="14" fill="#EB001B" />
            <circle cx="28" cy="14" r="14" fill="#F79E1B" />
            <path d="M22 6.27A13.96 13.96 0 0 1 26.73 14 13.96 13.96 0 0 1 22 21.73 13.96 13.96 0 0 1 17.27 14 13.96 13.96 0 0 1 22 6.27z" fill="#FF5F00" />
        </svg>
    );
}

function RupayLogo() {
    return (
        <svg viewBox="0 0 80 28" className="h-7 w-auto">
            <rect x="0" y="4" width="50" height="20" rx="3" fill="#1a6caa" />
            <text x="5" y="19" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="12" fill="white">RuPay</text>
            <rect x="54" y="4" width="26" height="20" rx="3" fill="#f47920" />
            <text x="58" y="19" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="11" fill="white">©</text>
        </svg>
    );
}

// ─── Card Gradients by network ──────────────────────────────────────────────
const cardGradients: Record<CardNetwork, { front: string; back: string }> = {
    VISA: {
        front: 'from-[#1a237e] via-[#283593] to-[#3949ab]',
        back: 'from-[#283593] via-[#1a237e] to-[#0d1642]',
    },
    MASTERCARD: {
        front: 'from-[#1b1b2f] via-[#2c2c54] to-[#2e4057]',
        back: 'from-[#2c2c54] via-[#1b1b2f] to-[#0a0a15]',
    },
    RUPAY: {
        front: 'from-[#0a3d62] via-[#1e5f74] to-[#0e7490]',
        back: 'from-[#1e5f74] via-[#0a3d62] to-[#04252f]',
    },
};


export function FlippableCard({
    cardholderName, cardNumber, expiryDate, cvv, network, cardType, className,
}: FlippableCreditCardProps) {
    const grad = cardGradients[network];

    // Format number into groups of 4, handling both digits and bullet chars
    const displayNumber = cardNumber.replace(/\s/g, '').match(/.{1,4}/g)?.join('  ') ?? cardNumber;

    return (
        <div className={cn('group relative h-44 w-72 [perspective:1000px] cursor-pointer', className)}>
            <div className="relative h-full w-full rounded-2xl shadow-2xl transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">

                {/* ── FRONT ───────────────────────────────────────────────────────── */}
                <div className={cn(
                    'absolute inset-0 h-full w-full rounded-2xl bg-gradient-to-br [backface-visibility:hidden] p-5 text-white overflow-hidden',
                    grad.front
                )}>
                    {/* Decorative circles */}
                    <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/5" />
                    <div className="absolute -right-4 top-16 w-20 h-20 rounded-full bg-white/5" />
                    <div className="absolute left-12 bottom-6 w-28 h-28 rounded-full bg-white/5" />

                    {/* Top row */}
                    <div className="relative flex items-center justify-between mb-4">
                        {/* Chip */}
                        <div className="w-10 h-8 rounded-md bg-gradient-to-br from-yellow-300 to-yellow-500 flex items-center justify-center">
                            <div className="w-7 h-5 rounded-sm border border-yellow-600/40 grid grid-cols-2 gap-0.5 p-0.5">
                                {[...Array(4)].map((_, i) => <div key={i} className="bg-yellow-600/30 rounded-sm" />)}
                            </div>
                        </div>
                        {/* Network logo */}
                        <div className="flex-shrink-0">
                            {network === 'VISA' && <VisaLogo />}
                            {network === 'MASTERCARD' && <MastercardLogo />}
                            {network === 'RUPAY' && <RupayLogo />}
                        </div>
                    </div>

                    {/* Card number — renders whatever is passed (masked or real) */}
                    <p className="text-base font-mono tracking-widest mb-4 drop-shadow">
                        {displayNumber}
                    </p>

                    {/* Footer */}
                    <div className="flex items-end justify-between">
                        <div>
                            <p className="text-[9px] font-medium uppercase opacity-60 tracking-widest">Card Holder</p>
                            <p className="text-sm font-bold tracking-wide uppercase">{cardholderName}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[9px] font-medium uppercase opacity-60 tracking-widest">Valid Thru</p>
                            <p className="text-sm font-bold font-mono">{expiryDate}</p>
                        </div>
                    </div>

                    {/* Card type badge */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                        <span className="text-[9px] font-bold uppercase tracking-[0.2em] opacity-50">
                            {cardType}
                        </span>
                    </div>
                </div>

                {/* ── BACK ────────────────────────────────────────────────────────── */}
                <div className={cn(
                    'absolute inset-0 h-full w-full rounded-2xl bg-gradient-to-br [backface-visibility:hidden] [transform:rotateY(180deg)] overflow-hidden text-white',
                    grad.back
                )}>
                    {/* Magnetic strip */}
                    <div className="mt-8 h-10 w-full bg-black/60" />

                    {/* CVV section */}
                    <div className="mx-5 mt-4">
                        <div className="h-8 w-full rounded-md bg-white/90 flex items-center justify-end pr-3">
                            <p className="font-mono text-sm text-slate-800 font-bold tracking-widest">{cvv}</p>
                        </div>
                        <p className="text-[9px] font-semibold uppercase opacity-50 text-right mt-1 tracking-widest">CVV</p>
                    </div>

                    {/* Network + bank name */}
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                        <p className="text-[10px] opacity-50 font-medium uppercase tracking-wide">FinanceCore Bank</p>
                        <div>
                            {network === 'VISA' && <VisaLogo />}
                            {network === 'MASTERCARD' && <MastercardLogo />}
                            {network === 'RUPAY' && <RupayLogo />}
                        </div>
                    </div>
                </div>
            </div>

            {/* Hover hint */}
            <p className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-slate-400 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                Hover to flip
            </p>
        </div>
    );
}
