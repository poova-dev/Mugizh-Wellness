import React, { useId, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';

/**
 * Motion Primitives-inspired TextMorph component.
 * Morphs shared letters smoothly between words using layoutId spring physics.
 */
export function TextMorph({
  children,
  as: Component = 'span',
  className = '',
  style,
  transition,
}) {
  const uniqueId = useId();

  const characters = useMemo(() => {
    const charCounts = {};

    return children.split('').map((char) => {
      const lowerChar = char.toLowerCase();
      charCounts[lowerChar] = (charCounts[lowerChar] || 0) + 1;

      return {
        id: `${uniqueId}-${lowerChar}${charCounts[lowerChar]}`,
        label: char === ' ' ? '\u00A0' : char,
      };
    });
  }, [children, uniqueId]);

  const defaultTransition = {
    type: 'spring',
    stiffness: 280,
    damping: 18,
    mass: 0.3,
  };

  return (
    <Component className={className} aria-label={children} style={style}>
      <AnimatePresence mode="popLayout" initial={false}>
        {characters.map((character) => (
          <motion.span
            key={character.id}
            layoutId={character.id}
            style={{ display: 'inline-block' }}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transition || defaultTransition}
          >
            {character.label}
          </motion.span>
        ))}
      </AnimatePresence>
    </Component>
  );
}
