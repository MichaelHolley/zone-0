import type { Attachment } from 'svelte/attachments';

/** Attach to the sticky bar: a section becomes current once its top passes the bar's bottom edge. */
export function trackSections<Id extends string>(
	ids: readonly Id[],
	onchange: (id: Id) => void
): Attachment<HTMLElement> {
	return (bar) => {
		let frame = 0;

		function updateActive() {
			frame = 0;
			const threshold = bar.getBoundingClientRect().bottom + 32;
			let current = ids[0];

			for (const id of ids) {
				const target = document.getElementById(id);
				if (target && target.getBoundingClientRect().top <= threshold) current = id;
			}

			if (
				window.scrollY > 0 &&
				window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
			) {
				current = ids[ids.length - 1];
			}
			onchange(current);
		}

		function scheduleUpdate() {
			if (!frame) frame = requestAnimationFrame(updateActive);
		}

		const observer = new ResizeObserver(scheduleUpdate);
		observer.observe(document.documentElement);
		window.addEventListener('scroll', scheduleUpdate, { passive: true });
		window.addEventListener('resize', scheduleUpdate);
		scheduleUpdate();

		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', scheduleUpdate);
			window.removeEventListener('resize', scheduleUpdate);
		};
	};
}

export function scrollToSection(event: MouseEvent, id: string) {
	const target = document.getElementById(id);
	if (!target) return;
	event.preventDefault();
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
	target.focus({ preventScroll: true });
}
