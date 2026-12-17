import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

type MobileNavbarProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onSectionClick: (section: string) => void;
};

function MobileNavbar({ open, setOpen, onSectionClick }: MobileNavbarProps) {
  const links = [
    { name: "About", section: "about" },
    { name: "Services", section: "services" },
    { name: "Projects", section: "projects" },
    { name: "Contact", section: "contact" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] backdrop-blur-2xl bg-black/[0.6]"
        >
          <button
            onClick={() => setOpen(false)}
            className="absolute top-6 right-6 text-xs uppercase opacity-60"
          >
            Close
          </button>

          <div className="h-full flex flex-col justify-center px-8">
            <div className="space-y-6">
              {links.map((link, i) => (
                <motion.button
                  key={link.name}
                  onClick={() => onSectionClick(link.section)}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.08,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                  className="
                    block
                    text-left
                    text-[clamp(2.5rem,10vw,5rem)]
                    leading-[1]
                    tracking-tight
                    font-medium
                  "
                >
                  {link.name}
                </motion.button>
              ))}

              {/* BLOG */}
              <motion.a
                href="https://blog.axeldevelops.com/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{
                  duration: 0.6,
                  delay: (links.length + 1) * 0.08,
                  ease: [0.76, 0, 0.24, 1],
                }}
                className="
                  block
                  text-[clamp(2.5rem,10vw,5rem)]
                  leading-[1]
                  tracking-tight
                  font-medium
                "
              >
                Blog
              </motion.a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default MobileNavbar;
