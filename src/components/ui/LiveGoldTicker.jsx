import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowTrendUp } from '@fortawesome/free-solid-svg-icons';
import { useState, useEffect } from 'react';

const LiveGoldTicker = () => {
    // Simulated micro-fluctuations for realistic live ticker feeling till API is integrated
    const [gold24k, setGold24k] = useState(72540);
    const [gold22k, setGold22k] = useState(66480);
    const [silver, setSilver] = useState(84200);

    useEffect(() => {
        const interval = setInterval(() => {
            setGold24k(prev => prev + (Math.random() > 0.5 ? 10 : -10));
            setGold22k(prev => prev + (Math.random() > 0.5 ? 5 : -5));
        }, 15000);
        return () => clearInterval(interval);
    }, []);

    const RateItem = ({ label, price, unit = "10g" }) => (
        <span className="flex gap-2 items-center text-brand-brown-light pr-12 font-medium">
            <span className="font-bold text-brand-brown">{label}:</span> 
            ₹{price.toLocaleString('en-IN')}/{unit} 
            <FontAwesomeIcon icon={faArrowTrendUp} className="text-green-600 ml-1 text-[10px]" />
        </span>
    );

    return (
        <div className="bg-brand-offwhite border-b border-brand-gold/20 py-1.5 overflow-hidden relative z-[60]">
            <div className="flex">
                <motion.div 
                    className="flex whitespace-nowrap text-[11px] md:text-xs font-sans tracking-widest uppercase items-center"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ ease: "linear", duration: 40, repeat: Infinity }}
                >
                    {[1, 2].map((i) => (
                        <div key={i} className="flex items-center min-w-max">
                            <span className="flex items-center gap-2 pr-12 text-brand-brown font-bold tracking-[0.25em]">
                                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-red-600 rounded-full animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.8)]"></div> 
                                LIVE MARKET RATES
                            </span>
                            <RateItem label="24K GOLD" price={gold24k} />
                            <RateItem label="22K GOLD" price={gold22k} />
                            <RateItem label="SILVER" price={silver} unit="1Kg" />
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default LiveGoldTicker;
