import { auth } from '$lib/auth'; // path to your auth file
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { building } from '$app/environment';
import { redirect, type Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	if (event.route.id?.startsWith('/(app)/')) {
		const session = await auth.api.getSession({
			headers: event.request.headers
		});

		if (session) {
			event.locals.session = session?.session;
			event.locals.user = session?.user;

			return svelteKitHandler({ event, resolve, auth, building });
		} else {
			redirect(307, '/sign-in');
		}
	} else {
		return svelteKitHandler({ event, resolve, auth, building });
	}
};

// import { building } from '$app/environment';
// import type { Handle } from '@sveltejs/kit';
// import { svelteKitHandler } from 'better-auth/svelte-kit';
// import { auth } from '$lib/auth';

// export const handle: Handle = async ({ event, resolve }) => {
// 	const fetchedSession = await auth.api.getSession({
// 		headers: event.request.headers
// 	});

// 	if (fetchedSession) {
// 		const { user, session } = fetchedSession;
// 		event.locals.session = session;
// 		event.locals.user = user;
// 	} else {
// 		delete event.locals.session;
// 		delete event.locals.user;
// 	}

// 	return svelteKitHandler({ event, resolve, auth, building });
// };
