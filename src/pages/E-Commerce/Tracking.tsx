import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Truck, CheckCircle2, Box, ArrowRight, ArrowLeft, Clock, Navigation, Calendar, User, Phone, Mail, FileText, ChevronLeft, ChevronRight, PlusCircle, Undo2, Check, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import TrackingTimeline, { TimelineItem } from '@/components/ui/tracking-timeline';
import EstimatedDateBadge from '@/components/ui/estimated-arrival';
import { WorldMap } from '@/components/ui/world-map';
import { MultiLoader } from '@/components/ui/loader-2';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

const initialShipments = [
    { id: 'ORD-1205', customer: 'Alice Johnson', phone: '+1 (555) 123-4567', email: 'alice@example.com', weight: '4.2 lbs', courier: 'FedEx', tracking: 'FX1293819283', status: 'Out for Delivery', currentLocation: 'Local Distribution Center', dest: 'Los Angeles, CA', icon: Truck, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-500/10' },
    { id: 'ORD-1204', customer: 'Bob Smith', phone: '+1 (555) 987-6543', email: 'bob@example.com', weight: '1.5 lbs', courier: 'UPS', tracking: '1Z999999999', status: 'In Transit', currentLocation: 'European Hub (LHR)', dest: 'Chicago, IL', icon: Navigation, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-500/10' },
    { id: 'ORD-1203', customer: 'Charlie Brown', phone: '+1 (555) 555-5555', email: 'charlie@example.com', weight: '0.8 lbs', courier: 'DHL', tracking: 'DHL84739201', status: 'Delivered', currentLocation: 'Destination Facility', dest: 'Miami, FL', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
    { id: 'ORD-1202', customer: 'Diana Prince', phone: '+1 (555) 111-2222', email: 'diana@example.com', weight: '12.0 lbs', courier: 'USPS', tracking: '94001000000', status: 'Exception', currentLocation: 'Origin Sorting Facility', dest: 'Seattle, WA', icon: Clock, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-500/10' },
    { id: 'ORD-1201', customer: 'Evan Wright', phone: '+1 (555) 333-4444', email: 'evan@example.com', weight: '2.4 lbs', courier: 'FedEx', tracking: 'FX1293814444', status: 'In Transit', currentLocation: 'Customs Clearance', dest: 'Austin, TX', icon: Navigation, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-500/10' },
    { id: 'ORD-1200', customer: 'Rajesh Kumar', phone: '+91 98765 43210', email: 'rajesh@example.com', weight: '3.5 lbs', courier: 'Blue Dart', tracking: 'BD982739121', status: 'In Transit', currentLocation: 'Regional Sort Center', dest: 'Mumbai, India', icon: Truck, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-500/10' },
];

const parseLocation = (loc: string) => {
    if (!loc) return null;
    const l = loc.toLowerCase();
    if (l.includes('london') || l.includes('lhr')) return { lat: 51.5074, lng: -0.1278, label: "London", flag: "🇬🇧" };
    if (l.includes('new york') || l.includes('ny')) return { lat: 40.7128, lng: -74.0060, label: "New York", flag: "🇺🇸" };
    if (l.includes('los angeles') || l.includes('la')) return { lat: 34.0522, lng: -118.2437, label: "Los Angeles", flag: "🇺🇸" };
    if (l.includes('chicago')) return { lat: 41.8781, lng: -87.6298, label: "Chicago", flag: "🇺🇸" };
    if (l.includes('miami')) return { lat: 25.7617, lng: -80.1918, label: "Miami", flag: "🇺🇸" };
    if (l.includes('seattle')) return { lat: 47.6062, lng: -122.3321, label: "Seattle", flag: "🇺🇸" };
    if (l.includes('austin') || l.includes('tx')) return { lat: 30.2672, lng: -97.7431, label: "Austin", flag: "🇺🇸" };
    if (l.includes('mumbai') || l.includes('india') || l.includes('bombay')) return { lat: 19.0760, lng: 72.8777, label: "Mumbai", flag: "🇮🇳" };
    if (l.includes('paris')) return { lat: 48.8566, lng: 2.3522, label: "Paris", flag: "🇫🇷" };
    if (l.includes('tokyo')) return { lat: 35.6762, lng: 139.6503, label: "Tokyo", flag: "🇯🇵" };
    if (l.includes('sydney')) return { lat: -33.8688, lng: 151.2093, label: "Sydney", flag: "🇦🇺" };
    if (l.includes('dubai')) return { lat: 25.2048, lng: 55.2708, label: "Dubai", flag: "🇦🇪" };
    if (l.includes('frankfurt') || l.includes('berlin') || l.includes('germany')) return { lat: 50.1109, lng: 8.6821, label: "Frankfurt", flag: "🇩🇪" };
    return null;
}

export function Tracking() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedShipment, setSelectedShipment] = useState<any>(null);
    const [isLoadingDetails, setIsLoadingDetails] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 3;

    const handleTrackNow = (ship: any) => {
        setIsLoadingDetails(true);
        // Wait 800ms before showing the tracking interface
        setTimeout(() => {
            setSelectedShipment(ship);
            setIsLoadingDetails(false);
        }, 1200);
    };

    const [adminLoc, setAdminLoc] = useState('');
    const [adminStatus, setAdminStatus] = useState('In Transit');
    const [adminRemarks, setAdminRemarks] = useState('');
    const [isReturn, setIsReturn] = useState(false);

    // Initial timeline template for generating shipments
    const generateInitialTimeline = (): TimelineItem[] => [
        {
            id: 1, status: 'in-progress', title: 'Out for Delivery', date: 'Today, 8:12 AM', icon: <Truck className="h-4 w-4 text-white" />,
            details: [
                { date: 'Today', time: '8:12 AM', location: 'Local Distribution Center', description: 'Package is out for delivery with the local assigned courier.' },
                { date: 'Today', time: '6:30 AM', location: 'Local Distribution Center', description: 'Package sorted and loaded onto delivery vehicle.' }
            ]
        },
        {
            id: 2, status: 'completed', title: 'Arrived at Facility', date: 'Yesterday, 11:30 PM', icon: <MapPin className="h-4 w-4 text-white" />,
            details: [
                { date: 'Yesterday', time: '11:30 PM', location: 'Regional Hub, NY', description: 'Package arrived at the destination regional sort facility.' }
            ]
        },
        {
            id: 3, status: 'completed', title: 'Departed Facility', date: 'Oct 24, 6:15 PM', icon: <ArrowRight className="h-4 w-4 text-white" />,
            details: [
                { date: 'Oct 24', time: '6:15 PM', location: 'European Warehouse Hub (LHR)', description: 'Package has been dispatched and is en route to destination.' },
                { date: 'Oct 24', time: '4:00 PM', location: 'European Warehouse Hub (LHR)', description: 'Package processed through customs.' }
            ]
        },
        {
            id: 4, status: 'completed', title: 'Arrived at Facility', date: 'Oct 23, 2:00 PM', icon: <MapPin className="h-4 w-4 text-white" />,
            details: [
                { date: 'Oct 23', time: '2:00 PM', location: 'Origin Sorting Facility', description: 'Package received by carrier facility.' },
                { date: 'Oct 23', time: '1:15 PM', location: 'Origin Sorting Facility', description: 'Security scan completed.' }
            ]
        },
        {
            id: 5, status: 'completed', title: 'Label Created', date: 'Oct 22, 9:00 AM', icon: <Box className="h-4 w-4 text-white" />,
            details: [
                { date: 'Oct 22', time: '9:00 AM', location: 'Seller Warehouse', description: 'Shipping label has been generated by the seller.' },
                { date: 'Oct 21', time: '8:45 PM', location: 'Seller System', description: 'Order packing completed.' }
            ]
        }
    ];

    // Initialize global shipments state with individual timelines attached.
    const [shipments, setShipments] = useState(() =>
        initialShipments.map(s => ({ ...s, timeline: generateInitialTimeline() }))
    );

    // Selected shipment is now a reference to an item in the shipments array
    const activeShipmentData = shipments.find(s => s.id === selectedShipment?.id) || selectedShipment;

    const handleUpdateTimeline = (e: React.FormEvent) => {
        e.preventDefault();
        if (!adminLoc.trim() || !activeShipmentData) return;

        // Mark previous in-progress items as completed
        const currentTimeline = activeShipmentData.timeline || [];
        const updatedPrevious = currentTimeline.map((t: TimelineItem) =>
            t.status === 'in-progress' ? { ...t, status: 'completed' as const, icon: <CheckCircle2 className="h-4 w-4 text-white" /> } : t
        );

        // Map status to specific icons
        let newIcon = <MapPin className="h-4 w-4 text-white" />;
        if (adminStatus === 'Delivered') newIcon = <CheckCircle2 className="h-4 w-4 text-white" />;
        if (adminStatus === 'Out for Delivery') newIcon = <Truck className="h-4 w-4 text-white" />;
        if (isReturn) newIcon = <Undo2 className="h-4 w-4 text-white" />;

        // Inject the location directly into the Header Title so it's immediately visible
        const newItemTitle = isReturn
            ? `Returned to ${adminLoc} - ${adminStatus}` + (adminRemarks ? ` - ${adminRemarks}` : '')
            : `${adminStatus} at ${adminLoc}` + (adminRemarks ? ` - ${adminRemarks}` : '');

        const newItem: TimelineItem = {
            id: Date.now(),
            status: adminStatus === 'Delivered' ? 'completed' : 'in-progress',
            title: newItemTitle,
            date: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true }),
            icon: newIcon,
            details: [
                {
                    date: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric' }),
                    time: new Date().toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true }),
                    location: adminLoc,
                    description: adminRemarks || (isReturn ? 'Return shipment location scanned.' : 'Manual location override generated by Admin.')
                }
            ]
        };

        const newTimeline = [newItem, ...updatedPrevious];

        // Sync the top level tracking layout immediately!
        const updatedShipment = {
            ...activeShipmentData,
            status: adminStatus,
            currentLocation: adminLoc,
            timeline: newTimeline,
            icon: adminStatus === 'Delivered' ? CheckCircle2 : adminStatus === 'Exception' ? Clock : adminStatus === 'Out for Delivery' ? Truck : isReturn ? Undo2 : Navigation,
            color: adminStatus === 'Delivered' ? 'text-emerald-600' : adminStatus === 'Exception' ? 'text-rose-600' : adminStatus === 'Out for Delivery' ? 'text-indigo-600' : 'text-blue-600',
            bg: adminStatus === 'Delivered' ? 'bg-emerald-50 dark:bg-emerald-500/10' : adminStatus === 'Exception' ? 'bg-rose-50 dark:bg-rose-500/10' : adminStatus === 'Out for Delivery' ? 'bg-indigo-50 dark:bg-indigo-500/10' : 'bg-blue-50 dark:bg-blue-500/10',
        };

        setSelectedShipment(updatedShipment);
        setShipments((prev: any[]) => prev.map(s => s.id === updatedShipment.id ? updatedShipment : s));

        setAdminLoc('');
        setAdminRemarks('');
        setIsReturn(false);
    };

    const filteredShipments = shipments.filter(s =>
        s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.tracking.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.customer.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.max(1, Math.ceil(filteredShipments.length / ITEMS_PER_PAGE));
    const paginatedShipments = filteredShipments.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

    // Reset page on search
    React.useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    return (
        <motion.div className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6" variants={containerVariants} initial="hidden" animate="visible">

            <AnimatePresence mode="wait">
                {!selectedShipment ? (
                    <motion.div
                        key="table-view"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        {/* Header */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Shipment Tracking</h1>
                                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Monitor real-time locations and delivery histories for all outbound orders.</p>
                            </div>
                        </div>

                        {/* Table Section */}
                        <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/40 dark:shadow-none transition-all flex flex-col z-10">
                            <div className="p-5 border-b border-slate-100 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50 dark:bg-neutral-900/20 rounded-t-[1.5rem]">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Active Shipments</h3>
                                <div className="relative w-full sm:w-80">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                    <input
                                        type="text"
                                        placeholder="Search Order ID, Tracking #, or Customer..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all font-mono placeholder:font-sans"
                                    />
                                </div>
                            </div>

                            <div className="w-full overflow-x-auto lg:overflow-visible pb-40 lg:pb-0">
                                <table className="w-full text-left whitespace-nowrap lg:whitespace-normal">
                                    <thead className="bg-slate-50/80 dark:bg-neutral-900/50 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-neutral-800">
                                        <tr>
                                            <th className="px-6 py-4">Order ID & Tracking</th>
                                            <th className="px-6 py-4">Customer</th>
                                            <th className="px-6 py-4">Courier & Destination</th>
                                            <th className="px-6 py-4">Status</th>
                                            <th className="px-6 py-4 text-center">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                                        {paginatedShipments.map((ship) => (
                                            <tr key={ship.id} className="hover:bg-slate-50/50 dark:hover:bg-neutral-900/30 transition-colors group">
                                                <td className="px-6 py-4">
                                                    <div className="flex flex-col">
                                                        <span className="font-bold text-slate-900 dark:text-white cursor-pointer hover:text-blue-600 transition-colors">{ship.id}</span>
                                                        <span className="text-xs font-mono text-slate-500 mt-0.5">{ship.tracking}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                                                    {ship.customer}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className={cn("p-2 rounded-lg text-slate-500", ship.bg, ship.color)}><ship.icon size={16} /></div>
                                                        <div className="flex flex-col">
                                                            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{ship.courier}</span>
                                                            <span className="text-xs text-slate-500">{ship.dest}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={cn("px-2.5 py-1 text-[10px] uppercase font-bold tracking-widest rounded-lg border",
                                                        ship.status === 'Delivered' ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20" :
                                                            ship.status === 'Out for Delivery' ? "bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20" :
                                                                ship.status === 'Exception' ? "bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20" :
                                                                    "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20"
                                                    )}>{ship.status}</span>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <EstimatedDateBadge
                                                        estimatedDate={ship.status === 'Delivered' ? 'Delivered' : 'Tomorrow, 2:00 PM'}
                                                        dayOfWeek={ship.status}
                                                        deliveryType={ship.courier}
                                                        courier={ship.courier}
                                                        status={ship.status}
                                                        destination={ship.dest}
                                                        onTrackNow={() => handleTrackNow(ship)}
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                        {paginatedShipments.length === 0 && (
                                            <tr>
                                                <td colSpan={5} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                                                    No shipments active matching your search.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            <div className="p-4 border-t border-slate-100 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/50 dark:bg-neutral-900/20 rounded-b-[1.5rem]">
                                <div className="text-sm text-slate-500 dark:text-slate-400">
                                    Showing <span className="font-bold text-slate-700 dark:text-slate-300">{filteredShipments.length > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0}</span> to <span className="font-bold text-slate-700 dark:text-slate-300">{Math.min(currentPage * ITEMS_PER_PAGE, filteredShipments.length)}</span> of <span className="font-bold text-slate-700 dark:text-slate-300">{filteredShipments.length}</span> entries
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                        disabled={currentPage === 1}
                                        className="h-8 transition-colors disabled:opacity-50"
                                    >
                                        <ChevronLeft size={16} className="mr-1" /> Previous
                                    </Button>

                                    <div className="hidden sm:flex items-center text-sm px-1 gap-1">
                                        {Array.from({ length: totalPages }).map((_, i) => (
                                            <button
                                                key={i}
                                                onClick={() => setCurrentPage(i + 1)}
                                                className={cn("w-8 h-8 rounded-lg flex items-center justify-center font-bold transition-all duration-200",
                                                    currentPage === i + 1
                                                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md"
                                                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-neutral-800")}
                                            >
                                                {i + 1}
                                            </button>
                                        ))}
                                    </div>

                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                        disabled={currentPage === totalPages}
                                        className="h-8 transition-colors disabled:opacity-50"
                                    >
                                        Next <ChevronRight size={16} className="ml-1" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ) : isLoadingDetails ? (
                    <motion.div
                        key="loading-view"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center min-h-[500px] w-full bg-white/50 dark:bg-neutral-900/50 backdrop-blur-xl rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl"
                    >
                        <MultiLoader />
                        <p className="mt-8 text-slate-500 dark:text-slate-400 font-semibold tracking-wide animate-pulse">Syncing Active Transponders...</p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="detail-view"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="space-y-6"
                    >
                        {/* Page Header with Back Button */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                            <div className="flex items-center gap-4">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => setSelectedShipment(null)}
                                    className="h-10 w-10 border-slate-200 dark:border-neutral-800 rounded-xl hover:bg-slate-100 dark:hover:bg-neutral-800"
                                >
                                    <ArrowLeft size={18} />
                                </Button>
                                <div>
                                    <div className="flex items-center gap-3">
                                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Tracking Details</h1>
                                        <span className={cn("px-2.5 py-1 text-[10px] uppercase font-bold tracking-widest rounded-lg border",
                                            selectedShipment.status === 'Delivered' ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20" :
                                                selectedShipment.status === 'Out for Delivery' ? "bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20" :
                                                    selectedShipment.status === 'Exception' ? "bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20" :
                                                        "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20"
                                        )}>{selectedShipment.status}</span>
                                    </div>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 flex items-center gap-2">
                                        <FileText size={14} className="text-slate-400" /> Order {selectedShipment.id}
                                        <span className="text-slate-300 dark:text-neutral-700">•</span>
                                        <span className="font-mono text-slate-700 dark:text-slate-300">{selectedShipment.courier} {selectedShipment.tracking}</span>
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Button variant="outline" className="border-slate-200 dark:border-neutral-800">
                                    Notify Customer
                                </Button>
                                <Button variant="primary" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                                    Print Label
                                </Button>
                            </div>
                        </div>

                        {/* Grid Layout: Map & Details vs Timeline */}
                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                            {/* Left Column (Map & Info) */}
                            <div className="xl:col-span-2 space-y-6">
                                {/* Large Premium Map Representation */}
                                <div className="bg-[#f0f4f8] dark:bg-[#09090b] backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-inner overflow-hidden relative flex flex-col justify-center min-h-[400px]">
                                    <div className="absolute inset-0 z-0">
                                        {(() => {
                                            const originDot = { lat: 51.5074, lng: -0.1278, label: "European Hub (LHR)", flag: "🇬🇧" };
                                            const destinationDot = activeShipmentData.dest.includes('India')
                                                ? { lat: 19.0760, lng: 72.8777, label: `Dest: ${activeShipmentData.dest}`, flag: "🇮🇳" }
                                                : { lat: 40.7128, lng: -74.0060, label: `Dest: ${activeShipmentData.dest}`, flag: "🇺🇸" };

                                            const midDot = parseLocation(activeShipmentData.currentLocation);

                                            // Ensure the mid-point isn't just the exact same as start/end
                                            const isMidValid = midDot &&
                                                (Math.abs(midDot.lat - originDot.lat) > 1 || Math.abs(midDot.lng - originDot.lng) > 1) &&
                                                (Math.abs(midDot.lat - destinationDot.lat) > 1 || Math.abs(midDot.lng - destinationDot.lng) > 1);

                                            const mapDots = isMidValid
                                                ? [{ start: originDot, end: midDot }, { start: midDot, end: destinationDot }]
                                                : [{ start: originDot, end: destinationDot }];

                                            return (
                                                <WorldMap
                                                    dots={mapDots}
                                                    lineColor={activeShipmentData.status === 'Delivered' ? "#10b981" : activeShipmentData.status === 'Exception' ? "#f43f5e" : "#0ea5e9"}
                                                />
                                            );
                                        })()}
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-200/50 dark:from-neutral-950/80 to-transparent pointer-events-none z-10"></div>

                                    {/* Floating Overlay Status */}
                                    <div className="absolute bottom-6 left-6 right-6 md:left-1/2 md:-translate-x-1/2 md:w-max min-w-[300px] bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md rounded-2xl p-4 border border-slate-200 dark:border-neutral-800 shadow-2xl flex items-center gap-4 z-30 transform hover:-translate-y-1 transition-transform cursor-default">
                                        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shadow-inner", activeShipmentData.bg, activeShipmentData.color)}>
                                            <activeShipmentData.icon size={24} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">Current Location</p>
                                            <p className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                                                {activeShipmentData.currentLocation}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Order & Customer Information */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Consignee Details */}
                                    <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] p-6 shadow-xl shadow-slate-200/40 dark:shadow-none">
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                                            <User size={18} className="text-slate-400" /> Consignee Information
                                        </h3>
                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Name / Address</p>
                                                <p className="font-semibold text-slate-900 dark:text-white">{activeShipmentData.customer}</p>
                                                <p className="text-sm text-slate-600 dark:text-slate-400">123 Example Street, Apt 4B<br />{activeShipmentData.dest}, 90210</p>
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1"><Phone size={12} /> Phone</p>
                                                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{activeShipmentData.phone}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1"><Mail size={12} /> Email</p>
                                                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate" title={activeShipmentData.email}>{activeShipmentData.email}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Parcel Details */}
                                    <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] p-6 shadow-xl shadow-slate-200/40 dark:shadow-none">
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                                            <Box size={18} className="text-slate-400" /> Parcel Information
                                        </h3>
                                        <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                                            <div>
                                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Weight</p>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white">{activeShipmentData.weight}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Dimensions</p>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white">12x8x6 in</p>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Service Type</p>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5"><Truck size={14} className="text-blue-500" /> Express 2-Day</p>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Expected Date</p>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5"><Calendar size={14} className="text-emerald-500" /> Today</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Premium Admin Manual Update */}
                                    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-3xl p-6 md:p-8 shadow-sm md:col-span-2 relative overflow-hidden flex flex-col gap-6">
                                        <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-600"></div>
                                        <h3 className="text-[17px] font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
                                            <Navigation size={18} className="text-blue-600" /> Admin: Update Location
                                        </h3>
                                        <form onSubmit={handleUpdateTimeline} className="space-y-6">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Current Location</label>
                                                    <input
                                                        type="text"
                                                        list="location-options"
                                                        required
                                                        placeholder="e.g. Sorting Facility, NY"
                                                        value={adminLoc}
                                                        onChange={e => setAdminLoc(e.target.value)}
                                                        className="w-full bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-2xl px-5 py-3 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                                    />
                                                    <datalist id="location-options">
                                                        <option value="London (LHR), UK" />
                                                        <option value="New York, NY" />
                                                        <option value="Los Angeles, CA" />
                                                        <option value="Chicago, IL" />
                                                        <option value="Miami, FL" />
                                                        <option value="Seattle, WA" />
                                                        <option value="Austin, TX" />
                                                        <option value="Mumbai, India" />
                                                        <option value="Paris, France" />
                                                        <option value="Tokyo, Japan" />
                                                        <option value="Sydney, Australia" />
                                                        <option value="Dubai, UAE" />
                                                        <option value="Frankfurt, Germany" />
                                                    </datalist>
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Status Update</label>
                                                    <div className="relative">
                                                        <select
                                                            value={adminStatus}
                                                            onChange={e => setAdminStatus(e.target.value)}
                                                            className="w-full bg-slate-50/50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-2xl px-5 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none font-medium !bg-white focus:bg-white dark:focus:bg-neutral-950 transition-all"
                                                        >
                                                            <option value="In Transit">In Transit</option>
                                                            <option value="Out for Delivery">Out for Delivery</option>
                                                            <option value="Exception">Exception (Delay)</option>
                                                            <option value="Delivered">Delivered</option>
                                                        </select>
                                                        <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-400">
                                                            <ChevronDown size={16} />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="md:col-span-2 space-y-2">
                                                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Remarks (Optional)</label>
                                                    <input
                                                        type="text"
                                                        placeholder="e.g. Scanned at loading dock"
                                                        value={adminRemarks}
                                                        onChange={e => setAdminRemarks(e.target.value)}
                                                        className="w-full bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-2xl px-5 py-3 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                                    />
                                                </div>
                                            </div>
                                            <div className="flex flex-col sm:flex-row items-center justify-between pt-2 border-t border-slate-100 dark:border-neutral-800 mt-6 gap-4">
                                                <div
                                                    className="flex items-center gap-3 cursor-pointer group"
                                                    onClick={() => setIsReturn(!isReturn)}
                                                >
                                                    <div className={cn("w-5 h-5 rounded flex items-center justify-center transition-all", isReturn ? "bg-red-500 border-red-500" : "bg-slate-100 dark:bg-neutral-800 border border-slate-300 dark:border-neutral-700 group-hover:border-slate-400")}>
                                                        {isReturn && <Check size={14} className="text-white" />}
                                                    </div>
                                                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 select-none">Mark as Return Shipment</span>
                                                </div>
                                                <Button type="submit" variant="primary" className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md shadow-blue-500/10 px-6 py-2.5 font-semibold tracking-wide flex items-center gap-2 w-full sm:w-auto">
                                                    <PlusCircle size={16} /> Update Checkpoint
                                                </Button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column (Timeline) */}
                            <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] p-6 shadow-xl shadow-slate-200/40 dark:shadow-none h-fit sticky top-6">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-2">
                                    <Navigation size={18} className="text-blue-500" /> Shipment History
                                </h3>

                                <div className="mt-4">
                                    <TrackingTimeline items={activeShipmentData.timeline || []} />
                                </div>
                            </div>

                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
