import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

// usePathname burada dil öneki olmadan döner. next/navigation'daki sürüm, varsayılan dilde
// sunucuda "/tr/projects", tarayıcıda "/projects" verdiği için hydration hatasına yol açar.
export const { Link, usePathname, useRouter } = createNavigation(routing);
