// Menjalankan fungsi service satu kali. data: undefined = masih dimuat.
import { useEffect, useState } from "react";

export function useAsyncData(load, key) {
  const [state, setState] = useState({ data: undefined, failed: false });

  useEffect(() => {
    let active = true;
    load(key)
      .then((data) => active && setState({ data, failed: false }))
      .catch(() => active && setState({ data: undefined, failed: true }));
    return () => {
      active = false;
    };
  }, [load, key]);

  return state;
}
