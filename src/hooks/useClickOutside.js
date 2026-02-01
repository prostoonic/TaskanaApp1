import { useEffect } from 'react';

export function useClickOutside({ ref, isOpen, onClose, ignoreSelector = '[data-ignore-outside]' }) {
    useEffect(() => {
        if (!isOpen) return;

        function handleClickOutside(e) {
            if (e.target.closest(ignoreSelector)) return;

            if (ref.current && !ref.current.contains(e.target)) {
                onClose();
            }
        }

        function handleKeyDown(e) {
            if (e.key === 'Escape') {
                onClose();
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose, ref, ignoreSelector]);
}
