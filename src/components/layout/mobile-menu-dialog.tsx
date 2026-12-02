"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";

type MobileMenuDialogProps = {
	id: string;
	label: string;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	children: ReactNode;
};

type MenuPhase = "closed" | "open" | "closing";

export function MobileMenuDialog({
	id,
	label,
	open,
	onOpenChange,
	children,
}: MobileMenuDialogProps) {
	const reducedMotion = useReducedMotion();
	const triggerRef = useRef<HTMLButtonElement>(null);
	const restoreFocusRef = useRef(false);
	const previousOpenRef = useRef(open);
	const [phase, setPhase] = useState<MenuPhase>(open ? "open" : "closed");
	const duration = reducedMotion ? 0 : 0.26;

	useEffect(() => {
		if (open && !previousOpenRef.current) setPhase("open");
		if (!open && previousOpenRef.current && phase === "open") {
			if (reducedMotion) setPhase("closed");
			else setPhase("closing");
		}
		previousOpenRef.current = open;
	}, [open, phase, reducedMotion]);

	useEffect(() => {
		if (phase !== "closed" || !restoreFocusRef.current) return;
		restoreFocusRef.current = false;
		triggerRef.current?.focus();
	}, [phase]);

	const finishClose = () => {
		setPhase("closed");
		onOpenChange(false);
	};

	return (
		<Dialog.Root
			open={phase !== "closed"}
			onOpenChange={(nextOpen, eventDetails) => {
				if (nextOpen) {
					setPhase("open");
					onOpenChange(true);
					return;
				}

				eventDetails.cancel();
				restoreFocusRef.current = true;
				if (reducedMotion) finishClose();
				else setPhase("closing");
			}}
			triggerId={`${id}-trigger`}
		>
			<Dialog.Trigger
				ref={triggerRef}
				id={`${id}-trigger`}
				type="button"
				data-menu-trigger
				aria-label={`Open ${label}`}
				className="grid size-11 shrink-0 place-items-center rounded-none border-0 bg-transparent text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
			>
				<Menu aria-hidden="true" className="size-[26px]" />
			</Dialog.Trigger>
			{phase !== "closed" && (
				<Dialog.Portal>
					<Dialog.Backdrop
						className="fixed inset-0 z-[60] bg-black/25 backdrop-blur-[12px] lg:hidden"
						render={
							<motion.div
								initial={{ opacity: 0 }}
								animate={{
									opacity: phase === "closing" ? 0 : 1,
									transition: { duration },
								}}
							/>
						}
					/>
					<Dialog.Viewport className="pointer-events-none fixed inset-0 z-[61] lg:hidden">
						<Dialog.Popup
							id={id}
							className="pointer-events-auto absolute right-4 top-[88px] flex max-h-[calc(100dvh-104px)] w-[calc(100%-32px)] max-w-[360px] flex-col overflow-y-auto overscroll-contain rounded-2xl border border-border bg-background p-3 text-foreground shadow-xl"
							render={
								<motion.div
									initial={{ y: reducedMotion ? 0 : -8, opacity: 0 }}
									animate={{
										y: phase === "closing" ? -12 : 0,
										opacity: phase === "closing" ? 0 : 1,
										transition: {
											duration:
												phase === "closing"
													? duration
													: reducedMotion
														? 0
														: 0.18,
										},
									}}
									onAnimationComplete={() => {
										if (phase === "closing") finishClose();
									}}
								/>
							}
						>
							<div className="flex h-11 shrink-0 items-center justify-between border-b border-border px-3">
								<Dialog.Title className="font-heading text-sm font-semibold capitalize">
									{label}
								</Dialog.Title>
								<Dialog.Close
									type="button"
									aria-label={`Close ${label}`}
									className="grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
								>
									<X aria-hidden="true" className="size-5" />
								</Dialog.Close>
							</div>
							{children}
						</Dialog.Popup>
					</Dialog.Viewport>
				</Dialog.Portal>
			)}
		</Dialog.Root>
	);
}
