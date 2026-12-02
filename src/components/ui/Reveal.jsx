import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../../animations/variants.js';

/** Scroll-triggered reveal. Respects reduced motion via the global MotionConfig. */
export default function Reveal({ as = 'div', children, className = '', delay = 0, variants = fadeUp, amount = 0.2, ...rest }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={variants}
      transition={{ delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export function RevealGroup({ as = 'div', children, className = '', gap = 0.08, amount = 0.15, ...rest }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount }} variants={stagger(gap)} {...rest}>
      {children}
    </Comp>
  );
}

export function RevealItem({ as = 'div', children, className = '', ...rest }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp className={className} variants={fadeUp} {...rest}>
      {children}
    </Comp>
  );
}
