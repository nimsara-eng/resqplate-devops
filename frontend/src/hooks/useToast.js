// Small toast message state: const { toast, showToast } = useToast();
import { useCallback, useState } from 'react';

export default function useToast() {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg, tone = 'success') => {
    setToast({ msg, tone });
    setTimeout(
      () => setToast((prev) => (prev?.msg === msg ? null : prev)),
      tone === 'error' ? 5000 : 3600,
    );
  }, []);

  return { toast, showToast };
}
