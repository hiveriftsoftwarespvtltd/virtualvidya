import { motion, AnimatePresence } from 'motion/react';
import { MessagesSquare, X, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export function WhatsAppButton() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const whatsappNumber = '918126535439'; // Format: country code + number without spaces
  const displayNumber = '+91 81265 35439';
  const message = encodeURIComponent('Hi! I would like to know more about online courses.');

  const handleClick = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <motion.div
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 20 }}
        onHoverStart={() => setShowTooltip(true)}
        onHoverEnd={() => setShowTooltip(false)}
      >
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          className="relative bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-2xl flex items-center justify-center transition-all group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            width: isExpanded ? 'auto' : '56px',
            paddingLeft: isExpanded ? '16px' : '0',
            paddingRight: isExpanded ? '16px' : '0',
          }}
          style={{
            height: '56px',
          }}
        >
          {/* Pulse Animation Ring */}
          <motion.div
            className="absolute inset-0 rounded-full bg-[#25D366]"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.7, 0, 0.7],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Icon and Content */}
          <div className="relative flex items-center gap-2 md:gap-3">
            <motion.div
              animate={{ rotate: isExpanded ? 90 : 0 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              {isExpanded ? (
                <X className="h-6 w-6 md:h-7 md:w-7" />
              ) : (
                <MessagesSquare className="h-6 w-6 md:h-7 md:w-7" />
              )}
            </motion.div>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="hidden md:flex flex-col overflow-hidden whitespace-nowrap"
                >
                  <span className="text-sm font-semibold">Chat with us</span>
                  <span className="text-xs opacity-90">{displayNumber}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.button>

        {/* Tooltip - Desktop Only */}
        <AnimatePresence>
          {showTooltip && !isExpanded && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-xl whitespace-nowrap hidden md:block"
            >
              <div className="text-sm font-semibold">Need help? Chat with us!</div>
              <div className="text-xs opacity-75">{displayNumber}</div>
              {/* Arrow */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-0 h-0 border-t-8 border-b-8 border-l-8 border-transparent border-l-gray-900" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Expanded Menu */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="absolute bottom-16 md:bottom-20 right-0 bg-white rounded-2xl shadow-2xl overflow-hidden"
              style={{ width: '280px', maxWidth: 'calc(100vw - 32px)' }}
            >
              <div className="bg-gradient-to-r from-[#25D366] to-[#20BA5A] p-4 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="h-6 w-6 text-[#25D366]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-base md:text-lg">Virtual Vidya</h3>
                    <p className="text-xs opacity-90">Typically replies instantly</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50">
                <div className="bg-white rounded-lg p-3 md:p-4 mb-3 shadow-sm relative">
                  <div className="absolute -top-2 left-4 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-white" />
                  <p className="text-xs md:text-sm text-gray-700 mb-2">
                    Hi there! 👋 How can we help you today?
                  </p>
                  <p className="text-xs text-gray-500">
                    Get free counseling for online courses
                  </p>
                </div>

                <button
                  onClick={handleClick}
                  className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors group text-sm md:text-base"
                >
                  <MessageCircle className="h-5 w-5 group-hover:scale-110 transition-transform" />
                  <span>Start Chat on WhatsApp</span>
                </button>

                <div className="mt-3 text-center">
                  <a
                    href={`tel:${displayNumber.replace(/\s/g, '')}`}
                    className="text-xs md:text-sm text-[#2B5BA6] hover:text-[#FF7B35] font-medium transition-colors"
                  >
                    Or call us: {displayNumber}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Mobile Overlay - Shows when expanded */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setIsExpanded(false)}
        />
      )}
    </>
  );
}