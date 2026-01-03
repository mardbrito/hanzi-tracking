import { createAuthClient } from 'better-auth/svelte';

export const authClient = createAuthClient();

// Tip: You can also export specific methods if you prefer:
export const { signIn, signUp, useSession } = authClient;
