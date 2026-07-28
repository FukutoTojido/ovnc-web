import type { ReactNode } from "react";
import { CircleCheckBig } from "~/components/animate-ui/icons/circle-check-big";
import { CircleX } from "~/components/animate-ui/icons/circle-x";
import { Ellipsis } from "~/components/animate-ui/icons/ellipsis";
import { AnimateIcon } from "~/components/animate-ui/icons/icon";
import { buttonVariants } from "~/components/ui/button";
import { Card, CardContent, CardFooter } from "~/components/ui/card";
import { Separator } from "~/components/ui/separator";
import { type TicketDataDto, TicketStatus } from "~/dto/ticket.dto";
import TicketInformation from "./TicketInformation";

type StatusOutput = { label: string; description: ReactNode; icon: ReactNode };

const STATUSES: Partial<Record<TicketStatus, StatusOutput>> = {
	[TicketStatus.COMPLETED]: {
		label: "Hoàn tất!",
		description: (
			<>
				Email xác nhận sẽ được gửi đến bạn.
				<br /> Hẹn gặp bạn tại sự kiện!
			</>
		),
		icon: (
			<CircleCheckBig
				size={128}
				className="text-green-400 drop-shadow-[0_0_40px] drop-shadow-green-400"
			/>
		),
	},
	[TicketStatus.CANCELED]: {
		label: "Đã hủy",
		description: (
			<>
				Vé của bạn đã bị hủy.
				<br />
				Vui lòng đăng ký vé mới
			</>
		),
		icon: (
			<CircleX
				size={128}
				animation="path"
				className="text-red-400 drop-shadow-[0_0_40px] drop-shadow-red-400"
			/>
		),
	},
	[TicketStatus.PENDING]: {
		label: "Đang chờ thanh toán",
		description: (
			<>
				Vé của bạn đang được chờ thanh toán.
				<br />
				Vui lòng tải lại trang nếu bạn đã thanh toán!
			</>
		),
		icon: (
			<Ellipsis
				size={128}
				animation="jump"
				className="text-white drop-shadow-[0_0_40px] drop-shadow-white"
			/>
		),
	},
};

const getStatus = (status?: TicketStatus) => {
	switch (status) {
		case TicketStatus.CANCELED:
			return STATUSES[TicketStatus.CANCELED];
		case TicketStatus.ONSITE:
		case TicketStatus.COMPLETED:
			return STATUSES[TicketStatus.COMPLETED];
	}
	return STATUSES[TicketStatus.PENDING];
};

export default function Complete({ data }: { data?: TicketDataDto }) {
	const { label, icon, description } = getStatus(data?.status) as StatusOutput;

	return (
		<Card className="w-full justify-center items-center">
			<CardContent className="gap-4 flex flex-col items-center py-8">
				<AnimateIcon animateOnView>{icon}</AnimateIcon>
				<div className="space-y-2 text-center">
					<h1 className="text-3xl font-extrabold">{label}</h1>
					<p className="primary">{description}</p>
				</div>
			</CardContent>
			<Separator />
			<TicketInformation />
			<CardFooter className="w-full">
				<a href="./" className={buttonVariants({ className: "w-full" })}>
					Danh sách vé đã mua
				</a>
			</CardFooter>
		</Card>
	);
}
